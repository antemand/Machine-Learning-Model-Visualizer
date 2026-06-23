import base64,os 
base=os.path.dirname(os.path.abspath(__file__)) 
def wb(p,b): 
 f=os.path.join(base,p) 
 os.makedirs(os.path.dirname(f),exist_ok=True) 
 with open(f,'wb') as h: h.write(base64.b64decode(b)) 
 print('Created:',p)


