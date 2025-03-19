import os
from flask import Flask
from flask import request
import requests
from datetime import datetime
from urllib.parse import urlparse

#  https://drive.usercontent.google.com/download?id=1Jick0kJZEodu9wLcI4Qm60RfS4IpJCGA&export=download&authuser=0&confirm=t&uuid=99377f78-2518-4d86-a2ee-6194068030b1&at=AEz70l4UYvkw6WJSHrWnnYwIQ21c%3A1742373907581

app = Flask(__name__)

@app.route('/flask')
def hello_world():
    return 'Hello from the server, the time is {}'.format(datetime.now())

@app.route('/save', methods=['GET', 'POST'])
def load():
    return load_and_save()


def load_and_save():
    print('load')
    name = 'test.js'
    url =  "https://storage.googleapis.com/public-gra/menus/menu-gra.js"
    # http://127.0.0.1:8080/load?url=https://storage.googleapis.com/public-gra/menus/menu-gra.js
    resp = request.get_json(silent=True)
    if not resp:
        resp = request.args
    if resp:
        if 'url' in resp:
            url = resp['url']
        if 'name' in resp:
            name = resp['name']
    print(url)
    parsed_uri = urlparse(url )
    host = '{uri.scheme}://{uri.netloc}/'.format(uri=parsed_uri)
    print(host)
    result = requests.get(url)
    if (result.status_code == 200):
        with open('/usr/share/nginx/html/menus/' + name, 'w') as f:
            f.write(result.text)
    return 'Code=' + str(result.status_code)

if __name__ == "__main__":
    app.run(debug=True,host='0.0.0.0',port=int(os.environ.get('PORT')))
