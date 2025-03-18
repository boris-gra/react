#!/usr/bin/env bash
set -e

nginx -g "daemon off;"  &
flask run --port 8081 &

wait -n