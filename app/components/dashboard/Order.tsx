import type { FC } from "react";
import type { SocketOrder } from "../common/socket/useOrdersSocket";
import type { CreateTableResponse } from "~/services/Tables";

export interface OrderProps extends SocketOrder {
    acceptOrder: (orderId: string) => void;
    rejectOrder: (orderId: string) => void;
    completeOrder: (orderId: string) => void;
    addCommentToOrder?: (orderId: string, comment: string) => void;
    tables: CreateTableResponse[]
}

export const Order: FC<OrderProps> = ({ acceptOrder,
    completeOrder,
    rejectOrder, ...order },) => {
    return (
        <div className="bg-white p-6 m-4 rounded border border-gray-300 max-w-md w-full">
            <h2 className="text-xl font-semibold">Mesa: {
                order.tables.length > 0 ? order.tables.map(t => t.name).join(", ") : "Sin mesa"
            }</h2>
            <p className={`
                ${order.status === 'pending' ? 'text-yellow-500' :
                    order.status === 'accepted' ? 'text-green-500' :
                        order.status === 'rejected' ? 'text-red-500' :
                            order.status === 'completed' ? 'text-blue-500' :
                                order.status === 'paid' ? 'text-gray-500' :
                                    order.status === 'creating' ? 'text-gray-500' :
                                        'text-gray-500'}
                `}>Status: {order.status}</p>
            <p className="text-gray-500">Products: {order.products.map(p => `${p.id} (x${p.quantity})`).join(", ")}</p>
            <p className="text-gray-500">Comments: {order.comments.join(`\n`)}</p>
            <div className="flex gap-2 mt-4">
                <button onClick={() => acceptOrder(order.id)} className="bg-green-500 text-white px-4 py-2 rounded">Accept</button>
                <button onClick={() => rejectOrder(order.id)} className="bg-red-500 text-white px-4 py-2 rounded">Reject</button>
                <button onClick={() => completeOrder(order.id)} className="bg-blue-500 text-white px-4 py-2 rounded">Complete</button>
            </div>
        </div>
    );
}