import { useEffect, useState } from "react"
import type { SocketOrder } from "./useOrdersSocket"
import { socket } from "~/services/Socket"

export const useClientOrderSocket = () => {
    const [orderId, setOrderId] = useState("");
    const [companyId, setCompanyId] = useState<string>("");
    const [order, setOrder] = useState<SocketOrder>({
        id: "",
        companyId: "",
        status: "creating",
        products: [],
        comments: [""]
    })
    useEffect(() => {
        const companyIdFromUrl = new URL(window.location.href).searchParams.get("companyId");
        if (!companyIdFromUrl) {
            console.error("Company ID not found in URL");
            throw new Error("Company ID not found in URL");
        }
        setCompanyId(companyIdFromUrl);
        const handleUpdateOrder = (data: {order:SocketOrder}) => {
            console.log("Order updated:", data);

            setOrder(data.order);
        }
        socket.on('partner-order-updated', handleUpdateOrder)
        return () => {
            socket.off('partner-order-updated', handleUpdateOrder);
        }
    }, [orderId])



    const updateOrder = (order: SocketOrder) => {
        console.log("Updating order:", orderId);
        const companyId = new URL(window.location.href).searchParams.get("companyId");
        order.companyId = companyId || "";
        order.id = orderId;
        console.log('socket', socket.connected);
        socket.emit('order-updated', { order, companyId });
        setOrder(order);
        console.log("Creating order:", { ...order, companyId });
    }

    return {
        order,
        updateOrder,
        orderId,
        setOrderId, companyId,
        setOrder
    }

}