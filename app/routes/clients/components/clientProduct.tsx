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

                <div className="absolute top-0 left-0 w-full h-screen backdrop-blur-sm  flex items-end justify-center z-30">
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

                                <Button className="w-full" variant="secondary" onClick={(e) => {
                                    console.log('cerrar modal');
                                    console.log('isOpen', isOpen);
                                    e.stopPropagation();
                                    setIsOpen(false)
                                }}>Cerrar</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>)}
            <div>
                <img src={imageUrl} alt={`Producto ${name}`} className="rounded-l-lg max-w-28 h-full object-cover min-h-32" />
            </div>
            <div className="overflow-hidden max-w-full h-1/4 px-1">
                <span className="block font-semibold text-lg mb-1 mt-1 max-h-lh overflow-hidden">
                    {name}
                </span>
                <span className="block  text-sm text-gray-600 mb-1 mt-1 max-h-lh overflow-hidden">
                    {description}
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
            <div className="min-w-14 flex flex-col gap-2 items-center justify-between mr-2 my-4 ">
                <Button
                    onClick={addProductToOrder}
                >
                    + 1
                </Button>
                {products.some(p => p.id === productId) && <Button
                    className=""
                    onClick={removeProductFromOrder}
                    variant="secondary"
                >
                    - 1
                </Button>}
            </div>
        </li>
    );
}