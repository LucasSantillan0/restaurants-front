import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { FC, MouseEventHandler } from "react";
import { Button } from "~/components/common/Button";
import type { SocketOrder } from "~/components/common/socket/useOrdersSocket";
import type { CreateProductResponse } from "~/services/Products";
import { AnimatePresence, motion } from "framer-motion";
interface ProductDetailProps {
    product: CreateProductResponse | null
    isOpen: boolean;
    products: { id: string; quantity: number }[];
    updateOrder: (order: SocketOrder) => void;
    order: SocketOrder;
    setCurrentProduct: (product: (CreateProductResponse | null)) => void;
}

export const ProductDetail: FC<ProductDetailProps> = ({ product, products,
    isOpen, updateOrder, order, setCurrentProduct
}) => {


    const addProductToOrder: MouseEventHandler<HTMLButtonElement> = (e) => {
        e.stopPropagation();
        if (!product) return;
        const existingProduct = products.find(p => p.id === product._id);
        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            products.push({ id: product._id, quantity: 1 });
        }
        updateOrder({
            ...order,
            products: [...products]
        });
    }
    const removeProductFromOrder: MouseEventHandler<HTMLButtonElement> = (e) => {
        e.stopPropagation();
        if (!product) return;
        const existingProduct = products.find(p => p.id === product._id);
        if (existingProduct) {
            if (existingProduct.quantity > 1) {
                existingProduct.quantity -= 1;
            } else {
                const index = products.indexOf(existingProduct);
                products.splice(index, 1);
            }
            updateOrder({
                ...order,
                products: [...products]
            });
        }
    }


    return <div>
        <AnimatePresence>
            {
                isOpen && product && (
                    <motion.div
                        onClick={(e) => {
                            console.log('cerrar modal');
                            console.log('isOpen', isOpen);
                            e.stopPropagation();
                            setCurrentProduct(null)
                        }}
                        className={`fixed top-0 left-0 w-full h-screen backdrop-blur-sm  flex items-end justify-center z-30
           
            `}              transition={{ duration: 0.2, ease: "easeInOut" }}
                            initial={{ opacity: 0, translateY: '100%' }}
                            animate={{ opacity: 1, translateY: '0%' }}
                            exit={{ opacity: 0, translateY: '100%' }}

                    >

                        <button className="absolute top-4 left-4 border border-gray-700 rounded-lg py-1 px-2 bg-white" onClick={(e) => {
                            e.preventDefault()
                        }}>
                            <FontAwesomeIcon icon={faArrowLeft} color="#364153" size="1x" />
                        </button>
                        <div className={`bg-white rounded-t-lg shadow-lg border border-gray-300 border-b-0 max-w-11/12 w-full min-h-10/12 
                        
                         `}>
                            <img src={product?.imageUrl} alt="producto banner" className="max-h-44 w-full object-cover rounded-t-lg" height="176px" />
                            <div className="p-4">

                                <h2 className="text-xl font-semibold mb-4">{product?.name}</h2>
                                <p className="text-gray-700 mb-2"><strong>Descripción:</strong> {product?.description}</p>
                                <p className="text-gray-700 mb-2"><strong>Precio:</strong> $ {product?.price}</p>
                                <p className="text-gray-700 mb-2"><strong>Categorías:</strong> {product?.categories.join(", ")}</p>
                                <span className="block text-gray-500 text-sm mb-4 min-h-lh">
                                    {(() => {
                                        const quantity = products.find(p => p.id === product?._id)?.quantity || 0;
                                        return quantity && quantity > 0 ? (
                                            ` ${quantity} unidades pedidas`
                                        ) : '';
                                    })()}
                                </span>
                                <div className="flex flex-row gap-2 mb-14 mt-6">
                                    <Button className="w-full" onClick={addProductToOrder}>
                                        Pedir 1</Button>
                                    <Button className="w-full"
                                        variant="secondary" onClick={removeProductFromOrder}>Quitar 1</Button>
                                </div>
                                <div>

                                </div>
                            </div>
                        </div>
                    </motion.div>
                )
            }

        </AnimatePresence>

    </div>
}