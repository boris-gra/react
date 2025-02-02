#https://forums.docker.com/t/dockerize-a-react-vite-application/140270/6
FROM node:23-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

#EXPOSE 5713

ENTRYPOINT ["npm", "run", "dev", "--", "--port=3000", "--host=0.0.0.0"]