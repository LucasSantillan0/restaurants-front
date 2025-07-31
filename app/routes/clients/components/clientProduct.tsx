import { faArrowLeft, faBackward, faBackwardStep, faHandBackFist, faMinus, faPlus, faStepBackward } from "@fortawesome/free-solid-svg-icons";
import { faBackspace } from "@fortawesome/free-solid-svg-icons/faBackspace";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, type FC, type MouseEvent, type MouseEventHandler } from "react";
import { Button } from "~/components/common/Button";
import type { SocketOrder } from "~/components/common/socket/useOrdersSocket";
import type { CreateProductResponse } from "~/services/Products";
import { motion } from "framer-motion";
export interface ClientProductProps extends SocketOrder {
    updateOrder: (order: SocketOrder) => void;
    setCurrentProduct: (product: CreateProductResponse) => void;
    product: CreateProductResponse
}

export const ClientProduct: FC<ClientProductProps> = (props) => {
    const { updateOrder, product, setCurrentProduct
        , status, products, comments, id, date, companyId
    } = props;
    const { _id: productId, name, price, imageUrl, } = product;
    const [isOpen, setIsOpen] = useState(false);

    const addProductToOrder: MouseEventHandler<HTMLButtonElement> = (e) => {
        e.stopPropagation();
        const existingProduct = products.find(p => p.id === productId);
        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            products.push({ id: productId, quantity: 1 });
        }
        updateOrder({
            id,
            companyId,
            status,
            products,
            comments,
            date
        });
    }
    const removeProductFromOrder: MouseEventHandler<HTMLButtonElement> = (e) => {
        e.stopPropagation();
        const existingProduct = products.find(p => p.id === productId);
        if (existingProduct) {
            if (existingProduct.quantity > 1) {
                existingProduct.quantity -= 1;
            } else {
                const index = products.indexOf(existingProduct);
                products.splice(index, 1);
            }
            updateOrder({
                id,
                companyId,
                status,
                products,
                comments,
                date
            });
        }
    }
    return (
        <motion.li className="flex flex-row justify-between border border-gray-300 rounded-lg  mb-4  min-h-1/4"
            onClick={(e) => {
                e.preventDefault();
                props.setCurrentProduct(product)
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
        >

            <div className="flex flex-row items-start justify-start w-full max-w-3/4 gap-0">
                <img src={imageUrl} alt={`Producto ${name}`} className="rounded-l-lg max-w-28 h-full object-cover min-h-32" />
                <div className="overflow-hidden max-w-full pl-4">

                    <span className="block font-semibold text-md mb-1 mt-3  overflow-hidden">
                        {name}
                    </span>

                    <span className={`block text-gray-500 text-sm mb-1 
                    ${products.find(p => p.id === productId)?.quantity ? 'mb-1' : 'mb-4'}`}>
                        $ {price}
                    </span>
                    <span className="block text-gray-500 text-sm mb-4">
                        {(() => {
                            const quantity = products.find(p => p.id === productId)?.quantity || 0;
                            return quantity && quantity > 0 ? (
                                `${quantity} unidades pedidas`
                            ) : '';
                        })()}
                    </span>
                </div>
            </div>

            <div className="min-w-14 flex flex-col gap-2 items-center justify-between mr-2 my-4 ">
                <Button
                    onClick={addProductToOrder}
                >
                    <FontAwesomeIcon icon={faPlus} size="1x" />
                </Button>
                {products.some(p => p.id === productId) && <Button
                    className=""
                    onClick={removeProductFromOrder}
                    variant="secondary"
                >
                    <FontAwesomeIcon icon={faMinus} size="1x" />
                </Button>}
            </div>
        </motion.li>
    );
}