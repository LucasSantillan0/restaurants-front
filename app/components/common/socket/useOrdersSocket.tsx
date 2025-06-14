import { useEffect, useState } from "react"
import { socket } from "~/services/Socket"

export interface SocketOrder {
    id: string;
    companyId: string;
    products: { id: string, quantity: number }[];
    status: "creating" | "pending" | "accepted" | "rejected" | "completed" | 'paid';
    comments: string[];
}
export interface OrdersSocket {
    orders: SocketOrder[];
    acceptOrder: (orderId: string) => void;
    rejectOrder: (orderId: string) => void;
    completeOrder: (orderId: string) => void;
    addCommentToOrder: (orderId: string, comment: string) => void;
    setOrder: (orders: SocketOrder[]) => void;
}

export const useOrdersSocket: () => OrdersSocket = () => {
    const [orders, setOrder] = useState<SocketOrder[]>([]);
    useEffect(() => {
        const companyId = localStorage.getItem("companyId");
        if (!companyId) {
            console.error("Company ID not found in local storage");
            throw new Error("Company ID not found in local storage");
        }
        const handleNewOrder = (order: SocketOrder) => {
            console.log("New order received:", order);
            setOrder((prevOrders) => [...prevOrders, order]);
        }
        const handleOrderUpdated = ({ order }: { order: SocketOrder }) => {
            console.log("Order updated:", order);
            console.log("Current orders:", orders);
            if (orders.some(o => o.id.toString() === order.id.toString())) {
                console.log("Order already exists, updating it:", order);
                setOrder((prevOrders) => {
                    return prevOrders.map((o) => o.id === order.id ? order : o);
                });
                return
            }
            setOrder((prevOrders) => [...prevOrders, order]);
        }
        const handleOrderDeleted = (orderId: string) => {
            console.log("Order deleted:", orderId);
            setOrder((prevOrders) => prevOrders.filter((o) => o.id !== orderId));
        }


        socket.on(`new-order`, handleNewOrder)
        socket.on(`order-updated`, handleOrderUpdated)
        socket.on(`order-deleted`, handleOrderDeleted)
        return () => {
            socket.off(`new-order`, handleNewOrder)
            socket.off(`order-updated`, handleOrderUpdated)
            socket.off(`order-deleted`, handleOrderDeleted)
        }
    }, [orders])
    const acceptOrder = (orderId: string) => {
        console.log("Accepting order:", orderId);
        socket.emit('accept-order', { orderId, companyId: localStorage.getItem("companyId") });
    }
    const rejectOrder = (orderId: string) => {
        console.log("Rejecting order:", orderId);
        socket.emit('reject-order', { orderId, companyId: localStorage.getItem("companyId") });
    }
    const completeOrder = (orderId: string) => {
        console.log("Completing order:", orderId);
        socket.emit('complete-order', { orderId, companyId: localStorage.getItem("companyId") });
    }
    const addCommentToOrder = (orderId: string, comment: string) => {
        console.log("Adding comment to order:", orderId, comment);
        const existingOrder = orders.find(order => order.id === orderId);
        socket.emit('add-comment', {
            companyId: localStorage.getItem("companyId"),
            orderId,
            comment: existingOrder?.comments ? [...existingOrder.comments, `Restaurante: ${comment}`] : [comment]
        });
    }
    return {
        orders,
        acceptOrder,
        rejectOrder,
        completeOrder,
        addCommentToOrder,
        setOrder
    }
}