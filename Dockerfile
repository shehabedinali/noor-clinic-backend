FROM node:20

LABEL maintainer="noor Developer"
RUN rm -f /noor-clinic-backend
WORKDIR /noor-clinic-backend

COPY . .

RUN npm install

EXPOSE 3030

