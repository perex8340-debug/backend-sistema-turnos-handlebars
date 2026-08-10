const { Server } = require('socket.io');

let io = null;

const initSocket = (httpServer) => {
  io = new Server(httpServer);
  return io;
};

const getIO = () => io;

module.exports = { initSocket, getIO };
