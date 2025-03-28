import os
from flask import Flask
from flask import request
import requests
from datetime import datetime
from urllib.parse import urlparse
# https://stackoverflow.com/questions/3207219/how-do-i-list-all-files-of-a-directory
from os import listdir
from os.path import isfile, join
import subprocess


#  https://drive.usercontent.google.com/download?id=1Jick0kJZEodu9wLcI4Qm60RfS4IpJCGA&export=download&authuser=0&confirm=t&uuid=99377f78-2518-4d86-a2ee-6194068030b1&at=AEz70l4UYvkw6WJSHrWnnYwIQ21c%3A1742373907581

app = Flask(__name__)

title = '''
    <head>
        <meta charset="UTF-8">
        <title>Greed (flask)</title>
        <link rel="icon" type="image/svg+xml" href="../react.svg" />
    </head>
    '''

@app.route('/flask')
def hello_world():
    return '{} Hello from the server, the time is {} <br> {}' \
        .format(title,datetime.now(),run_com())

@app.route('/save', methods=['GET', 'POST'])
def load():
    return load_and_save()


def load_and_save():
    print('load')
    name = ''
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
        else:
            name = str(url).split("/")[-1]
    print(url)
    parsed_uri = urlparse(url )
    host = '{uri.scheme}://{uri.netloc}/'.format(uri=parsed_uri)
    print(host)
    mypath = '/usr/share/nginx/html/menus/'
    rez = ''
    if name != '':
        result = requests.get(url)
        if result.status_code == 200:
#             print(mypath + name)
            with open(mypath + name, 'w') as f:
                f.write(result.text)
        rez = 'Code={} <BR>'.format(result.status_code)
    files_list = [f for f in listdir(mypath) if isfile(join(mypath, f))]
    print(files_list)
    return '{}    {} Menus: {}'.format(title,rez, str(files_list))

def run_com():
    com = ''
    pass_com = ''
    resp = request.get_json(silent=True)
    if not resp:
        resp = request.args
    if resp:
        if 'com' in resp:
            com = resp['com']
        if 'pass' in resp:
            pass_com = resp['pass']
    pass_env = os.getenv('PASS', '12345')
    if (pass_com == pass_env) or com.startswith('ls') or com.startswith('cd') or com.startswith('more'):
        try:
            result = subprocess.check_output(com, shell = True, executable = "/bin/bash", stderr = subprocess.STDOUT)
        except subprocess.CalledProcessError as cpe:
            result = cpe.output
    else:
        result = b'NEEDED PASSWORD !!!'
    return 'command:  {} <br>'.format(com) + result.decode("utf-8").replace('\n','<br>')

if __name__ == "__main__":
    app.run(debug=True,host='0.0.0.0',port=int(os.environ.get('PORT')))
