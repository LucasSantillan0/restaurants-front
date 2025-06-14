import { Button } from "~/components/common/Button";
import { useClientOrderSocket } from "~/components/common/socket/useClientOrderSocket";
import { useClientSocket } from "~/components/common/socket/useSocket";
import { useClientFetch } from "./hooks/useClientFech";
import { ClientProduct } from "./components/clientProduct";
import banner from "~/assets/banner.jpg";
import { useEffect, useState } from "react";
import { getTables } from "~/services/Tables";
import { useIdle } from "./components/idleDetector";
import { socket } from "~/services/Socket";
import type { OrdersSocket, SocketOrder } from "~/components/common/socket/useOrdersSocket";
import { AcceptReview } from "./components/acceptReview";


export default function Clients() {
    const { connect } = useClientSocket();
    const [step, setStep] = useState<"code" | 'order' | 'reviewing' | 'cooking' | 'pay'>('code')
    const [isPriceVisible, setIsPriceVisible] = useState(false);
    const [comment, setComment] = useState("");
    const { order, updateOrder, orderId, setOrderId, companyId, setOrder } = useClientOrderSocket();
    const { company, products } = useClientFetch()
    useIdle(companyId, orderId);
    const verifyTableCode = async () => {
        try {
            const companyId = new URL(window.location.href).searchParams.get("companyId");
            if (!companyId) {
                throw new Error("Company ID is required");
            }
            const response = await getTables("", companyId)
            if (response.some(table => table.code.toString() === orderId.toString())) {
                connect(orderId, companyId);
                setOrder({ ...order, id: orderId, companyId, });
                setStep('order');
            }
        } catch (error) {
            console.error("Error verifying table code:", error);
            alert("Código de mesa inválido. Por favor, intenta nuevamente.");
        }
    }
    useEffect(() => {
        const handleRestart = () => {
            setStep('code');
            setOrderId('');
            setComment('');
            updateOrder({
                id: '',
                companyId: '',
                status: 'creating',
                products: [],
                comments: []
            });
        }
        const handleShareOrder = ({ socketId }: { socketId: string }) => {
            console.log("Share order with socketId:", socketId);
            socket.emit('share-order', { order, socketId });
        }
        const handleReceiveOrder = ({ order }: { order: SocketOrder }) => {
            console.log("Order received:", order);
            setOrderId(order.id);
            setOrder(order);
            setStep('order');
        }
        const handleStepReview = () => {
            console.log("Step review triggered");
            setStep('reviewing');
        }

        socket.on('start-sharing-order', handleShareOrder);
        socket.on('restart', handleRestart);
        socket.on('receive-order', handleReceiveOrder);
        socket.on('step-review', handleStepReview);
        return () => {
            socket.off('step-review', handleStepReview);
            socket.off('receive-order', handleReceiveOrder);
            socket.off('start-sharing-order', handleShareOrder);
            socket.off('restart', handleRestart);
        }
    }, [order, orderId, setOrder, setOrderId, setStep]);

    return (
        <div className="relative">
            <AcceptReview companyId={companyId} orderId={orderId}  />
            <header>
                <div className="w-full h-44 relative">
                    <div className="backdrop-blur-xs absolute w-full h-44 z-10 "></div>
                    <img src={banner} alt="Banner" className="w-full h-44 object-cover absolute " />
                </div>
                <div className=" -mt-4 z-20 relative rounded-t-lg bg-white flex gap-4">

                    <img src={company.logo} alt="Company Logo" width={100}
                        className=" ml-6 -translate-y-8 relative aspect-square rounded object-cover "
                    />
                    <h1 className="text-3xl font-bold text-gray-700 mt-4 capitalize">{company.name}</h1>
                </div>
            </header>
            {step === 'code' && (
                <section className="flex flex-col items-center justify-center">
                    <h2 className="text-2xl font-bold mb-4">Ingresa el código de tu mesa</h2>
                    <input
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                        type="text"
                        placeholder="Código de la mesa"
                        className="border border-gray-300 rounded-lg p-2 mb-4 w-64 focus:outline-red-400"
                    />
                    <Button onClick={(e) => { verifyTableCode() }}>Comenzar a pedir</Button>
                </section>
            )}
            {step === "order" && (
                <section className="">
                    <ul className="w-full p-4 box-border list-none h-full">
                        {products.map(product => (
                            <ClientProduct
                                key={product._id}
                                {...order}
                                {...product}
                                updateOrder={updateOrder}
                            />
                        ))}
                        <Button
                            className="w-full mt-4"
                            onClick={() => {
                                socket.emit('review-order', { orderId, companyId });
                            }}
                        >Ver mi orden</Button>
                    </ul>

                </section>
            )}
            {step === 'reviewing' && (
                <section className="flex flex-col items-center justify-center h-full px-4">
                    <h2 className="text-2xl font-bold mb-4">Revisando tu orden</h2>
                    <div className="text-gray-600 mb-4 ">
                        Tu orden contiene {order.products.length} pedidos. Asegúrate de que todo esté correcto antes de continuar.
                        {
                            order.products.map(p => {
                                console.log(p)
                                console.log(products)
                                return <span key={p.id} className="block mt-2 text-lg">
                                    <strong> {products.find(product => product._id === p.id)?.name} </strong>
                                    x {p.quantity}
                                </span>
                            }
                            )
                        }
                    </div>
                    <label htmlFor="comment" className="w-full mb-4 flex flex-col text-gray-600">
                        Tenés algún comentario o detalle que quieras agregar a tu pedido?
                        <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Ej: Con edulcorante..." id="comment" className="w-full border border-gray-300 mx-0 rounded mb-6 mt-4 p-2" >

                        </textarea>
                    </label>
                    <div className="w-full flex justify-between gap-4 ">
                        <Button
                            className="w-full"
                            variant="secondary" onClick={() => {

                                setStep('order')
                            }}>Volver</Button>
                        <Button
                            className="w-full"
                            onClick={() => {
                                updateOrder({
                                    ...order, status: 'completed',
                                    comments: [...order.comments, comment]
                                });
                                setStep('cooking')
                            }}>Continuar</Button>
                    </div>
                </section>
            )}

            {
                step === 'cooking' && (
                    <section className="flex flex-col items-center justify-center h-full px-4">
                        <h2 className="text-2xl font-bold mb-4">{order.status === 'accepted' ?
                            "Tu pedido está siendo preparado" : 'Tu pedido se ha enviado'}</h2>
                        <p className="text-gray-600 mb-4">{
                            order.status === 'accepted' ?
                                "Por favor, espera mientras cocinamos tu comida." :
                                "Espera un momento mientras lo revisamos"
                        }</p>
                        <Button
                            className="w-full"
                            onClick={() => setIsPriceVisible(true)}>Ver precio</Button>
                        {
                            isPriceVisible && (
                                <div className="mt-4">
                                    <p className="text-lg font-semibold">Total: $ {order.products.reduce(
                                        (total, product) => {
                                            const productDetails = products.find(p => p._id === product.id);
                                            return total + (productDetails ? productDetails.price * product.quantity : 0);
                                        }, 0
                                    )}</p>
                                </div>
                            )
                        }
                    </section>
                )
            }

            {
                step === 'pay' && (
                    <section className="flex flex-col items-center justify-center h-full px-4">
                        <h2 className="text-2xl font-bold mb-4">Gracias por tu pedido!</h2>
                        <p className="text-gray-600 mb-4">Tu pedido ha sido recibido y está en preparación.</p>
                        <Button
                            className="w-full"
                            onClick={() => setStep('code')}>Volver al inicio</Button>
                    </section>
                )
            }
        </div>
    );
}