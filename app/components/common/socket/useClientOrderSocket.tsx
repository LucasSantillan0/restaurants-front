import { useEffect, useState } from "react"
import type { SocketOrder } from "./useOrdersSocket"
import { socket } from "~/services/Socket"

export const useClientOrderSocket = () => {
    const [orderId, setOrderId] = useState("");
    const [ongoingOrders, setOngoingOrders] = useState<SocketOrder[]>([]);
    const [companyId, setCompanyId] = useState<string>("");
    const [order, setOrder] = useState<SocketOrder>({
        id: "",
        companyId: "",
        status: "code",
        products: [],
        comments: [""],
        date: ''
    })

    useEffect(() => {
        const companyIdFromUrl = new URL(window.location.href).searchParams.get("companyId");
        if (!companyIdFromUrl) {
            console.error("Company ID not found in URL");
            throw new Error("Company ID not found in URL");
        }
        setCompanyId(companyIdFromUrl);
        const handleUpdateOrder = (data: { order: SocketOrder }) => {
            console.log("Order updated:", data);
            setOrder(data.order);
        }
        const handleOrderFromRestaurant = (data: { order: SocketOrder }) => {
            console.log("Order updated:", data);
            console.log("Current order ID:", orderId);
            console.log("Current order date:", order.date);
            if (data.order.id === orderId && data.order.date === order.date) {
                setOrder(data.order);
            }
        }
        const handleUpdateTable = (data: { orders: SocketOrder[] }) => {
            const { orders } = data;
            console.log("Orders updated:", orders);
            const ongoingOrders = orders.filter(o => ["pending", "accepted", "completed"].includes(o.status));
            const currentOrder = orders.find(o => o.status === "order");
            if (currentOrder) {
                setOrder(currentOrder);
                setOrderId(currentOrder.id);
            }
            if (ongoingOrders.length > 0) {
                setOngoingOrders(ongoingOrders);
            }
        }
        socket.on('partner-order-updated', handleUpdateOrder)
        socket.on('order-updated', handleOrderFromRestaurant)
        socket.on('update-table', handleUpdateTable)
        return () => {
            socket.off('order-updated', handleOrderFromRestaurant);
            socket.off('update-table', handleUpdateTable);
            socket.off('partner-order-updated', handleUpdateOrder);
        }
    }, [orderId,order,setOrder, setOngoingOrders, setCompanyId, setOrder]);


    interface UpdateOrderOptions { internal: boolean }
    const updateOrder = (order: SocketOrder, options?: UpdateOrderOptions) => {
        console.log("Updating order:", orderId);
        const companyId = new URL(window.location.href).searchParams.get("companyId");
        order.companyId = companyId || "";
        order.id = orderId;
        console.log('socket', socket.connected);
        if (!options?.internal) socket.emit('order-updated', { order, companyId });
        setOrder(order);
        console.log("Creating order:", { ...order, companyId });
    }

    return {
        order,
        updateOrder,
        orderId,
        setOrderId, companyId,
        setOrder,
        ongoingOrders
    }

}