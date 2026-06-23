import os 
import base64 
BASE = r"c:\Users\94r4n01d4ndr01d\Desktop\Machine Learning Model Visualizer\backend" 
 
def wb(path, b64): 
    full = os.path.join(BASE, path) 
    os.makedirs(os.path.dirname(full), exist_ok=True) 
    with open(full, 'wb') as f: 
        f.write(base64.b64decode(b64)) 
    print('Created:', path) 

