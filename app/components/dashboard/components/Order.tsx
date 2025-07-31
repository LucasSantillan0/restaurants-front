import { useState, type FC } from "react";
import type { SocketOrder } from "../../common/socket/useOrdersSocket";
import type { CreateTableResponse } from "~/services/Tables";
import type { CreateProductResponse } from "~/services/Products";
import { Button } from "~/components/common/Button";
import table from "~/assets/table.jpg";
import { Label } from "~/components/common/Label";
import { Input } from "~/components/common/Input";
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
    setOrderAsPaid: (order: SocketOrder, paymentMethod:string) => void;
}

export const Order: FC<OrderProps> = ({
    acceptOrder,
    companyProducts,
    completeOrder,
    rejectOrder,
    addCommentToOrder,
    setOrders,
    orders,
    restaurantDeleteOrder,
    setOrderAsPaid,
    serveOrder,
    ...order },) => {
    const [comment, setComment] = useState<string>("");
    const [paymentMethod, setPaymentMethod] = useState<string>("");
    const [isShowingAutocomplete, setIsShowingAutocomplete] = useState<boolean>(false);

    const getOrderStatus = () => {
        const statusTexts = {
            code: "Ingresando al sistema",
            order: "Revisando el menú",
            pending: "Esperando confirmación",
            accepted: "En cocina",
            completed: "Listo para servir",
            rejected: "Rechazado",
            done: "Servido",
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
                <img src={order.tables.find(o => o.code.toString() === order.id)?.imageUrl ?? table} alt="" className="block rounded-4xl max-w-full mb-6 w-full object-cover object-top max-h-60 aspect-square" />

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
            {
                order.status === 'done' &&
                <div className="pt-4 text-gray-500 flex flex-col" >
                    <span>
                        Metodo de pago:
                    </span>
                    <Input className="z-10" value={paymentMethod} onChange={(e) => {
                        setIsShowingAutocomplete(e.target.value.trim() === '')
                        setPaymentMethod(e.target.value)
                    }} onFocus={() => setIsShowingAutocomplete(true)}
                        onBlur={() => setTimeout(() => {
                            setIsShowingAutocomplete(false)
                        }, 300)}>
                    </Input>
                    <div className={`flex gap-2 flex-col  border-gray-200  border-t-0 rounded-b-md -mt-2 transition-all duration-300 ease-in-out
                        ${isShowingAutocomplete ? 'h-auto p-4 border border-t-0' : 'h-0 overflow-hidden p-0 border-0'}
                        *:cursor-pointer *:hover:bg-gray-100 *:hover:text-gray-700
                    *:border-gray-300 *:rounded *:p-2 *:text-sm *:border *:text-gray-500`}>
                        <span onClick={() => setPaymentMethod('Efectivo')} >Efectivo</span>
                        <span onClick={() => setPaymentMethod('Tarjeta')}>Tarjeta</span>
                        <span onClick={() => setPaymentMethod('Transferencia')}>Transferencia</span>
                    </div>

                </div>
            }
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
                    order.status === 'done' &&
                    <Button className="w-full" onClick={() => {
                        if (!paymentMethod) {
                            alert("Por favor, selecciona un método de pago.");
                            return;
                        }
                        setOrderAsPaid(order, paymentMethod);
                        
                    }}>Pagado</Button>
                }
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