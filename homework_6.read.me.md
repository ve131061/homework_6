## homework_5
Course: Highload Architect
Ершов Виктор Анатольевич
04.07.2025

GitHUB: https://github.com/ve131061/homework_6.git branch main

## Prerequisites

1. OS: Windows 10
2. install node.js: https://nodejs.org/en
3. install postgresql: https://www.postgresql.org/
4. install Redis server: https://github.com/microsoftarchive/redis/releases?roistat_visit=5225509


## Clone https://github.com/ve131061/homework_5.git branch main

## Run server
 
cd cd <homework_6 dir>
node ./src/server.js


## Реализованный функционал:

WebSocket сервер, при помощи которого клиенты, подписанные на определенный канал, будут сразу получать обновления постов своих друзей. Сообщения кэшируются, кэш реализован при помощи технологии publish / subscribe Redis.
Клиент, используя веб-форму (./src/client.html, )  подписывается на канал, вводя свой ID и имя канала. Реализация web-socket client: ./src/client.js 
На стороне веб-сервера создается подписка Redis на данный канал. При отправлении сообщаний в данный канал, все подписчики получают данное сообщение через веб-сокет. Реализация веб-сервера: ./src/server.js


