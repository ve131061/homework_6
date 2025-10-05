process.on('uncaughtException', function (err) {
  console.log(err);
});

import express from "express";
import {router} from './routes/index.js'
import {Redis} from 'ioredis';
import { createClient } from "redis";


// REST API
const app = express();
app.use(express.json());
app.use('/api', router);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Create pub / sub Redis clients
const sub = new Redis();
const pub = new Redis();


import { WebSocketServer } from 'ws';
import { parse, format, resolve } from 'url';
const wss = new WebSocketServer({ port: 8090 });

var clients = [];
var channel_id = '';
var user_id = '';


  wss.on('connection', function connection(ws, req) {
    const parsedUrl=parse(req.url, true);
    user_id = parsedUrl.query.id;
    channel_id = parsedUrl.query.channelId; 
    clients.push([ws, channel_id]);
    sub.subscribe(channel_id);

    ws.on('message', (message) => {
    var buf = Buffer.from(message);
    pub.publish('messages', message);

sub.on('message', (channel, message) => {
        for (let i = 0; i < clients.length; i++) {
          if (clients[i][0] !== ws && clients[i][0].readyState === WebSocket.OPEN) { 
            clients[i][0].send(message.toString());
          }        
        }
    });
});

    ws.on('close', () => {
      clients.splice(clients.indexOf(ws), 1); // Убираем клиента из списка при отключении
    });
});
