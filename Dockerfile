FROM node:20 AS build

WORKDIR /app/

COPY package*.json ./

# RUN npm install && \
#     apt-get update && \
#     apt-get --no-install-recommends install -y tzdata && \
#     apt-get clean && \
#     ln -fs /usr/share/zoneinfo/Asia/Phnom_Penh /etc/localtime && \
#     dpkg-reconfigure -f noninteractive tzdata

RUN npm ci && \
    apt-get update && \
    DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends tzdata && \
    ln -fs /usr/share/zoneinfo/Asia/Phnom_Penh /etc/localtime && \
    dpkg-reconfigure -f noninteractive tzdata && \
    apt-get clean && rm -rf /var/lib/apt/lists/*

COPY . ./

RUN npm run build

COPY certs dist/authorization/certs

CMD ["npm", "run", "start"]