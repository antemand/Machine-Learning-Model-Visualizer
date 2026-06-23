# Auto-generated build script
BASE = r"c:\Users\94r4n01d4ndr01d\Desktop\Machine Learning Model Visualizer\backend"
import os,base64
def wb(path,b64):
 f=os.path.join(BASE,path)
 os.makedirs(os.path.dirname(f),exist_ok=True)
 with open(f,"wb") as h:
  h.write(base64.b64decode(b64))
 print("Created:",path)
