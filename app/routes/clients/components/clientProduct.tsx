import { faArrowLeft, faBackward, faBackwardStep, faHandBackFist, faMinus, faPlus, faStepBackward } from "@fortawesome/free-solid-svg-icons";
import { faBackspace } from "@fortawesome/free-solid-svg-icons/faBackspace";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, type FC, type MouseEvent, type MouseEventHandler } from "react";
import { Button } from "~/components/common/Button";
import type { SocketOrder } from "~/components/common/socket/useOrdersSocket";
import type { CreateProductResponse } from "~/services/Products";

export interface ClientProductProps extends SocketOrder, CreateProductResponse {
    updateOrder: (order: SocketOrder) => void;
}

export const ClientProduct: FC<ClientProductProps> = (props) => {
    const { updateOrder, _id: productId, name, price, description,
        companyId, status, products, comments, imageUrl, categories, company, id, date
    } = props;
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
        <li className="flex flex-row justify-between border border-gray-300 rounded-lg  mb-4  min-h-1/4"
            onClick={(e) => {
                e.preventDefault();
                setIsOpen(true)
            }}
        >
            {isOpen && (<div>

                <div
                    onClick={(e) => {
                        console.log('cerrar modal');
                        console.log('isOpen', isOpen);
                        e.stopPropagation();
                        setIsOpen(false)
                    }}
                    className="fixed top-0 left-0 w-full h-screen backdrop-blur-sm  flex items-end justify-center z-30">
                    <button className="absolute top-4 left-4 border border-gray-700 rounded-lg py-1 px-2 bg-white" onClick={(e) => {
                        e.preventDefault()
                    }}>
                        <FontAwesomeIcon icon={faArrowLeft} color="#364153" size="1x" />
                    </button>
                    <div className={`bg-white rounded-t-lg shadow-lg border border-gray-300 border-b-0 max-w-11/12 w-full min-h-10/12 
                    
                     `}>
                        <img src={imageUrl} alt="producto banner" className="max-h-44 w-full object-cover rounded-t-lg" height="176px" />
                        <div className="p-4">

                            <h2 className="text-xl font-semibold mb-4">{name}</h2>
                            <p className="text-gray-700 mb-2"><strong>Descripción:</strong> {description}</p>
                            <p className="text-gray-700 mb-2"><strong>Precio:</strong> $ {price}</p>
                            <p className="text-gray-700 mb-2"><strong>Categorías:</strong> {categories.join(", ")}</p>
                            <span className="block text-gray-500 text-sm mb-4 min-h-lh">
                                {(() => {
                                    const quantity = products.find(p => p.id === productId)?.quantity || 0;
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
                </div>
            </div>)}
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
        </li>
    );
}