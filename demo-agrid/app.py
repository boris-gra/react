import os
from flask import Flask
from flask import request
from flask import Response
import requests
# from flask_cors import CORS
# import urllib.parse # urllib.parse.quote_plus(url)
from datetime import datetime
# https://stackoverflow.com/questions/3207219/how-do-i-list-all-files-of-a-directory
from os import listdir
from os.path import isfile, join
import subprocess


#  https://drive.usercontent.google.com/download?id=1Jick0kJZEodu9wLcI4Qm60RfS4IpJCGA&export=download&authuser=0&confirm=t&uuid=99377f78-2518-4d86-a2ee-6194068030b1&at=AEz70l4UYvkw6WJSHrWnnYwIQ21c%3A1742373907581

app = Flask(__name__)
# https://sky.pro/wiki/python/razreshenie-cors-vo-flask-dlya-zaprosov-cherez-j-query/
# http://localhost:8080/static/menus/menu-load.js
# CORS(app)

title = '''
    <head>
        <meta charset="UTF-8">
        <title>Greed (flask)</title>
        <link rel="icon" type="image/svg+xml" href="../react.svg" />
    </head>
    '''
parameters = 'Parameters: ?url= &name= ?com= &pass= '

@app.route('/flask')
def hello():
    return '{} Flask Ok!  {} <br><br>' \
        .format(title,datetime.now())

@app.route('/cors/', defaults={'url': None})
@app.route('/cors/<url>')
def cors(url):
    if url is not None:
        url_repl = str(url).replace('^','/')
        print('url_repl='+url_repl)
        result = requests.get(url_repl)
        if result.status_code == 200:
            return Response(result.text, mimetype='text/javascript')
        else:
            return str(result.status_code)
    return ''

@app.route('/save', methods=['GET', 'POST'])
def load():
    return load_and_save()


def load_and_save():
    print('load')
    com = ''
    pass_com = ''
    name = ''
    url =  ''
    # http://127.0.0.1:8080/load?url=https://storage.googleapis.com/public-gra/menus/menu-gra.js
    resp = request.get_json(silent=True)
    if not resp:
        resp = request.args
    if resp:
        if 'com' in resp:
            com = resp['com']
        if 'pass' in resp:
            pass_com = resp['pass']
        if 'url' in resp:
            url = resp['url']
        if 'name' in resp:
            name = resp['name']
        else:
            name = str(url).split("/")[-1]
    if 'com' in resp:
        pass_env = os.getenv('PASS', '12345')
        if (pass_com == pass_env) or com.startswith('ls') or com.startswith('cd'):
            try:
                result = subprocess.check_output(com, shell = True, executable = "/bin/bash", stderr = subprocess.STDOUT)
            except subprocess.CalledProcessError as cpe:
                result = cpe.output
        else:
            result = b'NEEDED PASSWORD !!!'
        return '{} <BR><BR> command:  {} <br>'.format(parameters,com) + result.decode("utf-8").replace('\n','<br>')
    else:
        mypath = '/usr/share/nginx/html/menus/'
        rez = ''
        if 'url' in resp:
            print(url)
            # host = '{uri.scheme}://{uri.netloc}/'.format(uri=urlparse(url))
            result = requests.get(url)
            if result.status_code == 200:
                with open(mypath + name, 'w') as f:
                    f.write(result.text)
            rez = 'Code={} <BR>'.format(result.status_code)
        files_list = [f for f in listdir(mypath) if isfile(join(mypath, f))]
        print(files_list)
        return '{}  {} <BR><BR>  {} Menus: {}'.format(title,parameters,rez, str(files_list))


if __name__ == "__main__":
    app.run(debug=True,host='0.0.0.0',port=int(os.environ.get('PORT')))
