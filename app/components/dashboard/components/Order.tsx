import { useState, type FC } from "react";
import type { SocketOrder } from "../../common/socket/useOrdersSocket";
import type { CreateTableResponse } from "~/services/Tables";
import type { CreateProductResponse } from "~/services/Products";
import { Button } from "~/components/common/Button";
import table from "~/assets/table.jpg";
export interface OrderProps extends SocketOrder {
    acceptOrder: (order: SocketOrder) => void;
    rejectOrder: (order: SocketOrder) => void;
    completeOrder: (order: SocketOrder) => void;
    addCommentToOrder?: (order: SocketOrder, comment: string) => void;
    setOrders: (orders: SocketOrder[]) => void;
    restaurantDeleteOrder: (order: SocketOrder) => void;
    tables: CreateTableResponse[]
    companyProducts?: CreateProductResponse[]
    orders: SocketOrder[];
    serveOrder: (order: SocketOrder) => void;
}

export const Order: FC<OrderProps> = ({ acceptOrder,
    companyProducts,
    completeOrder,
    rejectOrder,
    addCommentToOrder,
    setOrders,
    orders,
    restaurantDeleteOrder,
    serveOrder,
    ...order },) => {
    const [comment, setComment] = useState<string>("");

    const getOrderStatus = () => {
        const statusTexts = {
            code: "Ingresando al sistema",
            order: "Revisando el menú",
            pending: "Esperando confirmación",
            accepted: "En cocina",
            completed: "Listo para servir",
            rejected: "Rechazado",
            paid: "Pagado",
        } as const;

        return statusTexts[order.status as keyof typeof statusTexts] || order.status;
    }

    return (
        <div className="bg-white p-6 mt-4 rounded border border-gray-300 max-w-md w-full">
            <div>
                <span className="block pb-6 text-xl font-semibold"> {
                    order.tables.length > 0 ? order.tables.find(o => o.code.toString() === order.id)?.name : "Sin mesa"
                }</span>
                <img src={order.tables.find(o => o.code.toString() === order.id)?.imageUrl??table} alt="" className="block rounded-4xl max-w-full mb-6 w-full object-cover object-top max-h-60 aspect-square"  />
                
            </div>
            <p className={`
                ${order.status === 'pending' ? 'text-yellow-500' :
                    order.status === 'accepted' ? 'text-green-500' :
                        order.status === 'rejected' ? 'text-red-500' :
                            order.status === 'completed' ? 'text-blue-500' :
                                order.status === 'paid' ? 'text-gray-500' :
                                    'text-gray-500'}
                `}>Estado: {getOrderStatus()}</p>
            <span className="text-gray-500 my-1 block">
                {new Date(Number(order.date)).toLocaleTimeString('es-ES', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                })}
            </span>
            <div className="text-gray-400"> {
                order.products.map(p => {
                    const product = companyProducts?.find(cp => cp._id === p.id);

                    return <div key={p.id} className="flex items-center gap-2">
                        <span className="block text-gray-500 text-md"> {product?.name} x {p.quantity}
                        </span>
                        <span className="text-gray-500 text-md">
                            {product ? `($${product.price * p.quantity})` : '(Producto no encontrado)'}
                        </span>
                    </div>
                })
            }</div>
            <p className="text-gray-500">Comentarios: {order.comments.filter(c => c.trim() !== '').length ?
                order.comments.join(`\n`) : 'No hay comentarios'}</p>
            {order.status === 'pending' && <label htmlFor="comment" className="w-full  mt-4 flex flex-col text-gray-600">
                Agregar comentario:
                <textarea value={comment} onChange={e => setComment(e.target.value)}
                    placeholder="Ej: El cliente quiere el café con edulcorante..." id="comment" className="w-full border border-gray-300 mx-0 rounded mb-3 mt-3 p-2" >

                </textarea>
            </label>}

            <div className="flex gap-2 mt-4">
                {order.status === 'pending' && <Button className="w-full" onClick={() => {

                    if (addCommentToOrder && comment.trim() !== '') {
                        addCommentToOrder(order, comment);
                        setComment("");
                    }
                    acceptOrder(order)



                }}>Enviar a la cocina</Button>}
                {order.status === 'accepted' && <Button className="w-full" onClick={() => {
                    completeOrder(order);
                }}>Listo para servir</Button>}
                {order.status === 'completed' && <Button className="w-full" onClick={() => {
                    serveOrder(order);
                }}>Servido</Button>}
                {
                    order.status !== 'paid' &&
                    <Button className="w-full" variant='secondary' onClick={() => {
                        if (order.status !== 'code'
                            && order.status !== 'order'
                            && order.status !== 'pending'
                        ) {
                            restaurantDeleteOrder(order);
                            return;
                        }

                        setOrders(orders.filter((o) => {
                            if (!['code', 'order', 'pending'].includes(o.status)) {
                                return false
                            }
                            if (o.id === order.id) {
                                return o.date !== order.date;
                            }
                            return true;
                        }));
                        rejectOrder(order);
                    }}>Rechazar pedido</Button>}
            </div>
        </div>
    );
}