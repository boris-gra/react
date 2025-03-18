#https://github.com/ahmetb/multi-process-container-lazy-solution/blob/master/README.md
FROM nginx:stable-alpine
#FROM python:3-alpine

RUN apk add --no-cache \
    python3 \
    py3-requests \
    py3-flask \
	bash
#    py3-pip \

ENV TINI_VERSION v0.18.0
ADD https://github.com/krallin/tini/releases/download/${TINI_VERSION}/tini-static /tini
RUN chmod +x /tini

#./dist comment in .dockerignore
COPY ./dist /usr/share/nginx/html
COPY nginx-default.conf /etc/nginx/conf.d

WORKDIR /app
COPY app.py start.sh ./
RUN mkdir /usr/share/nginx/html/menus

ENTRYPOINT ["/tini", "--", "./start.sh"]
#CMD ["nginx", "-g", "daemon off;"]