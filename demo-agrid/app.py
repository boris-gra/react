import os
from flask import Flask
from flask import request
import requests
from datetime import datetime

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
    result = requests.get(url)
    if (result.status_code == 200):
        with open('/usr/share/nginx/html/menus/' + name, 'w') as f:
            f.write(result.text)
    return 'Code=' + str(result.status_code)

if __name__ == "__main__":
    app.run(debug=True,host='0.0.0.0',port=int(os.environ.get('PORT')))
