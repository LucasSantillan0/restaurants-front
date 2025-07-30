import { Button } from "~/components/common/Button";
import { useClientOrderSocket } from "~/components/common/socket/useClientOrderSocket";
import { useClientSocket } from "~/components/common/socket/useSocket";
import { useClientFetch } from "./hooks/useClientFech";
import { ClientProduct } from "./components/clientProduct";
import banner from "~/assets/banner.jpg";
import { useEffect, useState, type FormEvent } from "react";
import { getTables } from "~/services/Tables";
import { useIdle } from "./components/idleDetector";
import { socket } from "~/services/Socket";
import type { SocketOrder } from "~/components/common/socket/useOrdersSocket";
import { AcceptReview } from "./components/acceptReview";
import { AdminListener } from "./components/adminListener";
import type { Route } from "./+types/clients";
import { useFallbackImage } from "~/components/common/hooks/useFallbackImage";
import { LoadingSpinner } from "~/components/common/LoadingSpinner";
import type { CreateProductResponse } from "~/services/Products";
import { ProductDetail } from "./components/productDetail";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Foodx" },
        { name: "description", content: "Gestor de restaurantes" },
    ];
}


export default function Clients() {

    const { connect } = useClientSocket();
    const [isPriceVisible, setIsPriceVisible] = useState(false);
    const [comment, setComment] = useState("");
    const { order, updateOrder, orderId, setOrderId, companyId, setOrder, ongoingOrders } = useClientOrderSocket();
    const { activeCategory, setActiveCategory, company, products, categories, filteredProducts } = useClientFetch()
    const [isReviewing, setIsReviewing] = useState(false);
    const [currentProduct, setCurrentProduct] = useState<CreateProductResponse | null>(null);

    useIdle(companyId, orderId, order);
    const verifyTableCode = async (e: FormEvent) => {
        try {
            e.preventDefault();
            const companyId = new URL(window.location.href).searchParams.get("companyId");
            if (!companyId) {
                throw new Error("Company ID is required");
            }
            const response = await getTables("", companyId)
            if (response.some(table => table.code.toString() === orderId.toString())) {
                const date = Date.now().toString();
                setOrder({ ...order, id: orderId, companyId, status: 'order', date });
                console.log("Table code verified successfully, date is :", order.date);
                connect(orderId, companyId, date);
            }
        } catch (error) {
            console.error("Error verifying table code:", error);
            alert("Código de mesa inválido. Por favor, intenta nuevamente.");
        }
    }
    useEffect(() => {
        const handleRestart = () => {
            setOrderId('');
            setComment('');
            updateOrder({
                id: '',
                companyId: '',
                status: 'code',
                products: [],
                comments: [],
                date: ''
            }, { internal: true });
            setIsReviewing(false)
        }
        const handleShareOrder = ({ socketId }: { socketId: string }) => {
            console.log("Share order with socketId:", socketId);
            socket.emit('share-order', { order, socketId });
        }
        const handleReceiveOrder = ({ order }: { order: SocketOrder }) => {
            console.log("Order received:", order);
            setOrderId(order.id);
            setOrder(order);

        }
        const handleStepReview = () => {
            console.log("Step review triggered");

            updateOrder({
                ...order, status: 'pending',
                comments: [...order.comments, comment],
            });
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
    }, [order, orderId, setOrder, setOrderId]);

    useEffect(() => {
        console.log("Order :", order);
    }, [order])

    const { isLoaded, onLoad } = useFallbackImage()
    return (
        <div className="relative">
            <AdminListener />
            <AcceptReview companyId={companyId} orderId={orderId} />
            <header>
                <div className="w-full h-44 relative">
                    <div className="backdrop-blur-xs absolute w-full h-44 z-10 "></div>
                    <img
                        src={banner} alt="Banner" className="w-full h-44 object-cover absolute " />
                </div>
                <div className=" -mt-4 z-20 relative rounded-t-lg bg-white flex gap-4 h-fit">
                    <img src={company.logo} alt="Company Logo" width={100} onLoad={onLoad}
                        className={`ml-6 -translate-y-8 relative aspect-square rounded object-cover 
                            ${isLoaded ? 'block' : 'hidden'}
                            `}
                    />
                    {!isLoaded && (
                        <div className={`ml-6 w-24 h-24 -translate-y-8 relative aspect-square rounded object-cover 
                            
                            `}>
                            <LoadingSpinner isLoading={true}></LoadingSpinner>
                        </div>
                    )}
                    <h1 className="text-3xl font-bold text-gray-900 mt-4 capitalize block h-fit">{company.name}</h1>
                </div>
            </header>
            {order.status === 'code' && (
                <section className="flex flex-col items-center justify-center w-full">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800 ">Ingresa el código de tu mesa</h2>
                    <form action="" onSubmit={verifyTableCode} className="flex flex-col items-center justify-center">

                        <input
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                            type="text"
                            placeholder="Código de la mesa"
                            className="border border-gray-300 rounded-lg p-2 mb-4 w-64 focus:outline-red-400"
                        />
                        <Button type="submit">Comenzar a pedir</Button>
                    </form>
                </section>
            )}
            {order.status === "order" &&
                (
                    !isReviewing ? (
                        <section className="">
                            <div className="text-md block font-bold mb-2 px-4">
                                {ongoingOrders.length > 0 && (<div>
                                    <span >Pedidos en curso:</span>
                                    <ul className=" list-none m-0">
                                        {ongoingOrders.map(o => (
                                            <li key={`ongoing-${o.id}-${o.date}`} className="text-gray-600  font-normal mt-2">
                                                {o.products.map(t => `${products.find(p => p._id === t.id)?.name} x ${t.quantity}`).join(", ")}
                                            </li>
                                        ))}
                                    </ul>
                                </div>)}
                            </div>
                            <ul className="w-full px-4 box-border list-none h-full">
                                <div>
                                    <span className="block mb-2 font-bold">Categorías:</span>
                                    {categories.map(category => (
                                        <button onClick={() => activeCategory === category ? setActiveCategory(null) : setActiveCategory(category)}
                                            key={category}
                                            className={`
                                            bg-gray-100 rounded-full px-4 py-2 mr-2 mb-3 hover:bg-gray-200 transition-colors
                                            duration-100 w-fit
                                            ${activeCategory === category ? 'bg-white border border-gray-300' : ''}`}>
                                            <span className="text-gray-600 font-semibold ">{category}</span>
                                        </button>
                                    ))}
                                </div>
                                <ProductDetail
                                    products={order.products}
                                    isOpen={!!currentProduct}
                                    order={order}
                                    updateOrder={updateOrder}
                                    product={currentProduct}
                                    setCurrentProduct={setCurrentProduct}

                                />
                                <span className="text-md  font-bold block mb-4">Nuestra carta: </span>
                                {filteredProducts.map(product => (
                                    <ClientProduct
                                        key={product._id}
                                        {...order}
                                        product={product}
                                        setCurrentProduct={setCurrentProduct}
                                        updateOrder={updateOrder}
                                    />
                                ))}
                                <label htmlFor="comment" className="w-full  mt-12 flex flex-col text-gray-600">
                                    Tenés algún comentario o detalle que quieras agregar a tu pedido?
                                    <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Ej: Con edulcorante..." id="comment" className="w-full border border-gray-300 mx-0 rounded mb-3 mt-3 p-2" >

                                    </textarea>
                                </label>
                                <Button
                                    className="w-full disabled:opacity-50 mb-18"
                                    disabled={order.products.length === 0}
                                    onClick={() => {
                                        updateOrder({
                                            ...order,
                                            comments: [...order.comments, comment],
                                        });
                                        setComment('');
                                        setIsReviewing(true);
                                    }}
                                >Continuar</Button>
                            </ul>

                        </section>
                    )
                        : (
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
                                    <br />
                                    <strong>Comentarios:</strong> {order.comments.map(c => (
                                        <span key={c} className="block mt-2 text-lg">
                                            {c}
                                        </span>
                                    ))}
                                </div>

                                <div className="w-full flex justify-between gap-4 ">
                                    <Button
                                        className="w-full"
                                        variant="secondary" onClick={() => {

                                            setIsReviewing(false);
                                        }}>Volver</Button>
                                    <Button
                                        className="w-full"
                                        onClick={() => {
                                            console.log("Order to review:", order);
                                            socket.emit('review-order', { orderId, companyId });

                                        }}>Continuar</Button>
                                </div>
                            </section>
                        )
                )
            }

            {
                order.status === 'pending' && (
                    <section className="flex flex-col items-center justify-center h-full px-4">
                        <h2 className="text-2xl font-bold mb-4">
                            Tu pedido se ha enviado</h2>
                        <p className="text-gray-600 mb-4">
                            Espera un momento mientras lo revisamos</p>

                    </section>
                )
            }

            {
                order.status === 'accepted' && (
                    <section className="flex flex-col items-center justify-center h-full px-4">
                        <h2 className="text-2xl font-bold mb-4">
                            Estamos preparando tu pedido</h2>
                        <p className="text-gray-600 mb-4">
                            Estará listo pronto</p>
                        {!isPriceVisible && <Button
                            className="w-full"
                            onClick={() => setIsPriceVisible(true)}>Ver precio</Button>}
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
                order.status === 'paid' && (
                    <section className="flex flex-col items-center justify-center h-full px-4">
                        <h2 className="text-2xl font-bold mb-4">
                            Muchas gracias</h2>
                        <p className="text-gray-600 mb-4">
                            Vuelva pronto</p>

                    </section>
                )
            }
        </div>
    );
}