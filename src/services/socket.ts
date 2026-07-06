import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    // Connect to the same origin where the app is served
    socket = io({
      path: "/socket.io", // Default socket.io path
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    });
    
    socket.on("connect", () => {
      console.log("Connected to CyberShield simulation web socket server.");
    });

    socket.on("disconnect", () => {
      console.log("Disconnected from CyberShield simulation web socket server.");
    });
  }
  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}
