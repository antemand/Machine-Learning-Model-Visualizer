import base64,sys,os
base=os.path.dirname(os.path.abspath(__file__))
def wb(path, b64):
    full=os.path.join(base,path)
    os.makedirs(os.path.dirname(full),exist_ok=True)
    with open(full,'wb') as f: f.write(base64.b64decode(b64))
    print("Created:",path)
