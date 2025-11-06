FROM docker.io/node:25.1-bookworm-slim

WORKDIR /app

COPY ./package.json /app

RUN npm install && npm cache clean --force
RUN npm install --save-dev typescript ts-loader @types/react @types/react-dom

ENV PATH=./node_modules/.bin/:$PATH
