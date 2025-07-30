import { useEffect, useState } from "react"
import { socket } from "~/services/Socket"

export interface SocketOrder {
    id: string;
    companyId: string;
    products: { id: string, quantity: number }[];
    status: "code" | 'order' | "reviewing" | 'pending' | "accepted" | "rejected" | "completed" | "done"|'paid';
    comments: string[];
    date: string;
    paymentMethod?: string;
}
export interface OrdersSocket {
    orders: SocketOrder[];
    acceptOrder: (order: SocketOrder) => void;
    rejectOrder: (order: SocketOrder) => void;
    completeOrder: (order: SocketOrder) => void;
    addCommentToOrder: (order: SocketOrder, comment: string) => void;
    setOrders: (orders: SocketOrder[]) => void;
    restaurantDeleteOrder: (order: SocketOrder) => void;
    restaurantOrders: SocketOrder[];
    serveOrder: (order: SocketOrder) => void;
}

export const useOrdersSocket = () => {
    const [orders, setOrders] = useState<SocketOrder[]>([]);
    const [restaurantOrders, setRestaurantOrders] = useState<SocketOrder[]>([]);
    useEffect(() => {
        const companyId = localStorage.getItem("companyId");
        if (!companyId) {
            console.error("Company ID not found in local storage");
            throw new Error("Company ID not found in local storage");
        }
        const handleNewOrder = (order: SocketOrder) => {
            console.log("New order received:", order);
            setOrders((prevOrders) => [...prevOrders, order]);
        }
        const handleOrderUpdated = ({ order }: { order: SocketOrder }) => {
            console.log("Order updated:", order);
            console.log("Current orders:", orders);
            if (orders.some(o => (o.id.toString() === order.id.toString())
                && o.date === order.date)) {
                console.log("Order already exists, updating it:", order);

                setOrders((prevOrders) => {
                    return prevOrders.map((previousOrder) => {
                        if (previousOrder.id === order.id) {
                            if (previousOrder.date === order.date) {
                                return order
                            }
                            return previousOrder;
                        }
                        return previousOrder;
                    });
                });
                return
            }
            setOrders((prevOrders) => [...prevOrders, order]);
        }

        const handleOrderDeleted = ({ order }: { order: SocketOrder }) => {
            console.log("Order deleted:", order.id, order.date);
            setOrders(orders.filter((o) => {
                if (o.id === order.id) {
                    return o.date !== order.date;
                }
                return true;
            }));
        }
        const handleClientConnection = ({ companyId, orderId }: {
            companyId: string;
            orderId: string;
        }) => {
            const tableOrders = restaurantOrders.filter(o => o.id === orderId);
            console.log("Client connected to order:", orderId, "Company ID:", companyId);
            socket.emit('update-client-table', { orders: tableOrders, companyId, orderId });
        }
        const updatePeers = () => {
            socket.emit('update-peers', {
                companyId: localStorage.getItem("companyId"),
                orders: orders
            })
        }

        const peersUpdate = (data: { orders: SocketOrder[] }) => {
            console.log("Peers updated with orders:", data.orders);
            setOrders(data.orders);
        }
        const handleRestaurantOrders = ({ orders }: { orders: SocketOrder[] }) => {
            console.log("Restaurant orders updated:", orders);
            setRestaurantOrders(orders);
        }

        socket.on('peers-update', peersUpdate);
        socket.on('restaurant-orders', handleRestaurantOrders);
        socket.on('restaurant-connection', updatePeers);
        socket.on('client-connection', handleClientConnection);
        socket.on(`new-order`, handleNewOrder)
        socket.on(`order-updated`, handleOrderUpdated)
        socket.on(`order-rejected`, handleOrderDeleted)
        socket.on('delete-client-order', handleOrderDeleted)
        return () => {
            console.log("Cleaning up socket listeners");
            socket.off('delete-client-order', handleOrderDeleted);
            socket.off('restaurant-orders', handleRestaurantOrders);
            socket.off('peers-update', peersUpdate);
            socket.off('restaurant-connection', updatePeers);
            socket.off('client-connection', handleClientConnection);
            socket.off(`new-order`, handleNewOrder)
            socket.off(`order-updated`, handleOrderUpdated)
            socket.off(`order-rejected`, handleOrderDeleted)
        }
    }, [orders, restaurantOrders])



    const acceptOrder = (order: SocketOrder) => {
        console.log("Accepting order:", order);
        socket.emit('restaurant-create-order', { order: { ...order, status: "accepted" }, companyId: localStorage.getItem("companyId") });
    }
    const rejectOrder = (order: SocketOrder) => {
        console.log("Rejecting order:", order);
        socket.emit('reject-order', { order, companyId: localStorage.getItem("companyId") });
        socket.emit('update-peers', {
            companyId: localStorage.getItem("companyId"),
            orders: orders
        })
    }
    const restaurantDeleteOrder = (order: SocketOrder) => {
        console.log("Deleting order:", order);
        socket.emit('restaurant-delete-order', { orderId: order.id, date: order.date, companyId: localStorage.getItem("companyId") });
    }
    const completeOrder = (order: SocketOrder) => {
        console.log("Completing order:", order);
        socket.emit('restaurant-update-order', {
            order: {
                ...order,
                status: "completed"
            }, companyId: localStorage.getItem("companyId")
        });
    }
    const serveOrder = (order: SocketOrder) => {
        console.log("Serving order:", order);
        socket.emit('restaurant-update-order', {
            order: {
                ...order,
                status: "done"
            }, companyId: localStorage.getItem("companyId")
        });
    }
    const addCommentToOrder = (order: SocketOrder, comment: string) => {
        console.log("Adding comment to order:", order, comment);
        socket.emit('order-updated-restaurant', {
            order: {
                ...order,
                comment: order?.comments ? [...order.comments, `Restaurante: ${comment}`] : [comment]
            }
        });
    }
    const setOrderAsPaid = (order: SocketOrder, paymentMethod:string) => {
        console.log("Setting order as paid:", order);
        socket.emit('restaurant-update-order', {
            order: {
                ...order,
                status: "paid",
                paymentMethod
            }, companyId: localStorage.getItem("companyId")
        });
    }
    return {
        orders,
        acceptOrder,
        rejectOrder,
        completeOrder,
        addCommentToOrder,
        setOrders: setOrders,
        restaurantOrders,
        restaurantDeleteOrder,
        serveOrder,
        setOrderAsPaid
    }
}