import { useEffect } from "react";
import { useNavigate } from "react-router";
import { socket } from "~/services/Socket";
import type { SocketOrder } from "./useOrdersSocket";


export const useSocket = (orders: SocketOrder[], setOrders: (o: SocketOrder[]) => void) => {
    const navigate = useNavigate();
    useEffect(() => {
        socket.connect();
        return () => {
            socket.disconnect();
        };
    }, []);
    useEffect(() => {
        const companyId = localStorage.getItem("companyId");
        if (!companyId) {
            console.error("Company ID not found in local storage");
            navigate("/login");
            return;
        }
        const lastOrder = localStorage.getItem("orders");
        const lastTimeSaved = localStorage.getItem("lastTimeSaved");

        if (lastOrder && lastTimeSaved) {
            const parsedOrders: SocketOrder[] = JSON.parse(lastOrder);
            const timeSaved = parseInt(lastTimeSaved, 10);
            const currentTime = Date.now();
            if (currentTime - timeSaved < 5 * 60 * 1000) {
                setOrders(parsedOrders);
            } else {
                localStorage.removeItem("orders");
                localStorage.removeItem("lastTimeSaved");
            }
        }

        socket.emit('join', { role: "restaurant", companyId });
    }, []);
    useEffect(() => {
        const handleBeforeUnload = (e: BeforeUnloadEvent) => {
            localStorage.setItem("orders", JSON.stringify(orders));
            localStorage.setItem("lastTimeSaved", Date.now().toString());
            // Si querés mostrar un diálogo de confirmación (opcional):
            e.preventDefault();     // Necesario para algunos navegadores
            e.returnValue = '';     // Chrome/Edge/Firefox mostrarán un diálogo genérico
        };

        window.addEventListener("beforeunload", handleBeforeUnload);
        return () => window.removeEventListener("beforeunload", handleBeforeUnload);
    }, [orders, setOrders]);
}

export const useClientSocket = () => {
    useEffect(() => {
        socket.connect();
        return () => {
            socket.disconnect();
        };
    }, []);

    const connect = (orderId: string, companyId: string, date:string, tableId:string) => {
        socket.emit('join', { role: "client", companyId, orderId, tableId , date});
    }

    return { connect }

}