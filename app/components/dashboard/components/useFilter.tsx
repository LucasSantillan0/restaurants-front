import { useEffect, useState } from "react";
import type { OrdersSocket, SocketOrder } from "~/components/common/socket/useOrdersSocket";

export type OrderFilter = "none" | "pending" | "accepted" | "completed";

export const useFilter = (orders: SocketOrder[], restaurantOrders: SocketOrder[]) => {
    const [filteredOrders, setFilteredOrders] = useState<SocketOrder[]>([]);
    const [filter, setFilter] = useState<OrderFilter>("none");
    useEffect(() => {
        let newFilteredOrders: SocketOrder[] = [];
        switch (filter) {
            case "pending":
                newFilteredOrders = [...orders, ...restaurantOrders].filter(order => order.status === "pending");
                break;
            case "accepted":
                newFilteredOrders = [...orders, ...restaurantOrders].filter(order => order.status === "accepted");
                break;
            case "completed":
                newFilteredOrders = [...orders, ...restaurantOrders].filter(order => order.status === "completed");
                break;
            default:
                newFilteredOrders = [...orders, ...restaurantOrders];
        }
        setFilteredOrders(newFilteredOrders.sort((a, b) => a.date > b.date ? -1 : 1));
    }, [orders, filter, restaurantOrders]);

    return {
        filteredOrders,
        setFilter,
        filter
    };
}