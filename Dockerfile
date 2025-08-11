FROM node:20

LABEL maintainer="noor Developer"
WORKDIR /noor-clinic-backend

COPY . .

RUN npm install

CMD ["npm", "run", "dev"]

EXPOSE 3030

