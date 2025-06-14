import { io } from "socket.io-client";
import { environment } from "./Environment";

export const socket = io(environment.socketUrl, {
    transports: ["websocket"],	
})