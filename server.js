import WebSocket, { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

console.log('✅ Signaling server running on ws://192.168.0.3:8080');

let clients = [];

wss.on('connection', (ws) => {

  console.log('New client connected');
  clients.push(ws);

  ws.on('message', (message) => {
    console.log('Received:', message.toString());

    // Broadcast message to all other clients
    clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });

  ws.on('close', () => {
    console.log('Client disconnected');
    clients = clients.filter((client) => client !== ws);
  });
});
