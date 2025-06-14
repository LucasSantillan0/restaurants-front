import { useOutletContext } from "react-router";
import type { OrdersSocket } from "../common/socket/useOrdersSocket";
import { Order } from "./Order";
import { getTables, type CreateTableResponse } from "~/services/Tables";
import { useEffect, useState } from "react";

function useFatherSocket() {
    return useOutletContext() as OrdersSocket
}

export default function Dashboard() {
    
    const { orders,
        acceptOrder,
        addCommentToOrder,
        completeOrder,
        rejectOrder } = useFatherSocket()

    const [tables, setTables] = useState<CreateTableResponse[]>([])
    const fetchTables = async () => {
        try {
            const response = await getTables('', localStorage.getItem("companyId") || '');
            setTables(response);
            console.log('Tables fetched successfully:', response);
        } catch (error) {
            console.error('Error fetching tables:', error);
        }
    }
    useEffect(() => {
        fetchTables();
    },[])
    return (
        <div className="h-screen flex flex-col items-center justify-start mt-8">
            {orders.length > 0 ?
                orders.map((order) => (
                    <Order
                        tables={tables}
                        key={order.id}
                        acceptOrder={acceptOrder}
                        rejectOrder={rejectOrder}
                        completeOrder={completeOrder}
                        addCommentToOrder={addCommentToOrder}
                        {...order} />
                )) : 'No hay ordenes'}
        </div>
    );
}