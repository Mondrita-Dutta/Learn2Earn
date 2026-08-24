import sys

with open("backend/app/api/challenges.py", "r", encoding="utf-8") as f:
    content = f.read()

target = """    except Exception as e:
        print(f"Generate Error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to generate challenge.")"""

replacement = """    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail="Failed to generate challenge.")"""

content = content.replace(target, replacement)

with open("backend/app/api/challenges.py", "w", encoding="utf-8") as f:
    f.write(content)

print("Updated challenges.py")
