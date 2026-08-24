import logging
import requests
from typing import Optional, Dict, Any
from stellar_sdk import Server, Keypair, TransactionBuilder, Network
from stellar_sdk.exceptions import NotFoundError, BadRequestError, BadResponseError
from app.core.config import settings

logger = logging.getLogger(__name__)

class StellarService:
    def __init__(self):
        self.network_passphrase = settings.STELLAR_NETWORK_PASSPHRASE
        self.horizon_url = settings.STELLAR_HORIZON_URL
        self.server = Server(horizon_url=self.horizon_url)
        self.friendbot_url = "https://friendbot.stellar.org"

    def validate_address(self, address: str) -> bool:
        """Validates if a given string is a valid Stellar public key (G...)."""
        try:
            Keypair.from_public_key(address)
            return True
        except Exception:
            return False

    def get_account_balance(self, public_key: str) -> Dict[str, Any]:
        """
        Retrieves the native XLM balance for a Stellar Testnet account.
        Returns balance=0.0 and isFunded=False if account is not yet on ledger.
        """
        if not self.validate_address(public_key):
            raise ValueError("Invalid Stellar public key format.")

        try:
            account = self.server.accounts().account_id(public_key).call()
            balances = account.get("balances", [])
            for b in balances:
                if b.get("asset_type") == "native":
                    return {
                        "address": public_key,
                        "balance": float(b.get("balance", "0")),
                        "isFunded": True,
                        "currency": "XLM",
                        "network": "Stellar Testnet"
                    }
            return {
                "address": public_key,
                "balance": 0.0,
                "isFunded": True,
                "currency": "XLM",
                "network": "Stellar Testnet"
            }
        except NotFoundError:
            # Account not found on Testnet ledger (needs Friendbot funding)
            return {
                "address": public_key,
                "balance": 0.0,
                "isFunded": False,
                "currency": "XLM",
                "network": "Stellar Testnet"
            }
        except Exception as e:
            logger.error(f"Error querying Stellar account balance for {public_key}: {e}")
            raise e

    def fund_testnet_account(self, public_key: str) -> Dict[str, Any]:
        """
        Calls Stellar Testnet Friendbot to fund a newly created testnet account.
        """
        if not self.validate_address(public_key):
            raise ValueError("Invalid Stellar public key format.")

        try:
            response = requests.get(f"{self.friendbot_url}?addr={public_key}", timeout=15)
            if response.status_code == 200:
                return {
                    "success": True,
                    "message": "Account successfully funded with Testnet XLM via Friendbot",
                    "address": public_key
                }
            else:
                return {
                    "success": False,
                    "message": f"Friendbot response: {response.text}",
                    "address": public_key
                }
        except Exception as e:
            logger.error(f"Failed to fund account via Friendbot: {e}")
            return {
                "success": False,
                "message": f"Friendbot request failed: {str(e)}",
                "address": public_key
            }

    def verify_transaction(self, tx_hash: str) -> Dict[str, Any]:
        """
        Verifies a transaction on Stellar Testnet Horizon.
        Checks if transaction is present, validated, and succeeded.
        """
        if not tx_hash or len(tx_hash) != 64:
            return {
                "verified": False,
                "reason": "Invalid transaction hash format. Stellar hashes are 64 hex characters."
            }

        try:
            tx = self.server.transactions().transaction(tx_hash).call()
            successful = tx.get("successful", False)
            ledger = tx.get("ledger")
            created_at = tx.get("created_at")
            source_account = tx.get("source_account")
            memo = tx.get("memo")

            # Also fetch operations to verify amount and recipients
            ops_resp = self.server.operations().for_transaction(tx_hash).call()
            records = ops_resp.get("_embedded", {}).get("records", [])

            return {
                "verified": successful,
                "txHash": tx_hash,
                "ledger": ledger,
                "createdAt": created_at,
                "sourceAccount": source_account,
                "memo": memo,
                "operationsCount": len(records),
                "operations": records
            }
        except NotFoundError:
            return {
                "verified": False,
                "reason": "Transaction not found on Stellar Testnet ledger."
            }
        except Exception as e:
            logger.error(f"Error verifying transaction {tx_hash}: {e}")
            return {
                "verified": False,
                "reason": f"Horizon query error: {str(e)}"
            }

    def distribute_platform_reward(self, destination_address: str, amount_xlm: float, memo_text: str = "Learn2Earn") -> Dict[str, Any]:
        """
        Transfers Testnet XLM from platform distributor wallet to user if server secret is configured.
        """
        if not self.validate_address(destination_address):
            raise ValueError("Invalid destination Stellar public key.")

        if not settings.PLATFORM_DISTRIBUTOR_SECRET:
            logger.info("PLATFORM_DISTRIBUTOR_SECRET not configured. Recording verified reward allocation.")
            return {
                "executed": False,
                "reason": "Server distributor wallet not configured in environment.",
                "destination": destination_address,
                "amount": amount_xlm
            }

        try:
            source_keypair = Keypair.from_secret(settings.PLATFORM_DISTRIBUTOR_SECRET)
            source_account = self.server.load_account(source_keypair.public_key)

            # Build payment transaction
            tx = (
                TransactionBuilder(
                    source_account=source_account,
                    network_passphrase=self.network_passphrase,
                    base_fee=100
                )
                .append_payment_op(
                    destination=destination_address,
                    asset_type="native",
                    amount=f"{amount_xlm:.2f}"
                )
                .add_text_memo(memo_text[:28])
                .set_timeout(30)
                .build()
            )

            tx.sign(source_keypair)
            response = self.server.submit_transaction(tx)

            return {
                "executed": True,
                "txHash": response.get("hash"),
                "ledger": response.get("ledger"),
                "destination": destination_address,
                "amount": amount_xlm
            }
        except Exception as e:
            logger.error(f"Platform reward distribution failed: {e}")
            return {
                "executed": False,
                "error": str(e),
                "destination": destination_address,
                "amount": amount_xlm
            }

stellar_service = StellarService()
