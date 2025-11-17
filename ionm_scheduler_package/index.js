const express = require('express');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
const http = require('http');
const socketio = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketio(server);

app.use(bodyParser.json());
app.use(express.static(__dirname));

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

app.post('/webhook', async (req, res) => {
  const data = req.body;
  io.emit('update', data);
  try {
    await pool.query(
      'INSERT INTO sessions (patient, procedure, timestamp, status) VALUES ($1,$2, NOW(), $3)',
      [data.patient, data.procedure, data.status]
    );
  } catch(e){}
  res.json({ok:true});
});

app.get('/', (req,res)=>res.send("IONM Scheduler Running"));
server.listen(process.env.PORT || 3000);
