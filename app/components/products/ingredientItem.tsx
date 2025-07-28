import { faPencil, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, type Dispatch, type FC, type SetStateAction } from "react";
import type { CreateStockProps, CreateStockResponse } from "~/services/Stock";
import { Button } from "../common/Button";
import { useFatherContext } from "../common/hooks/useFatherContext";

interface IngredientItemProps extends CreateStockResponse {
    setCurrentIngredient: Dispatch<SetStateAction<CreateStockResponse | null>>;
    setIsCreatingRecipe: () => void;
    aggregateStock: (stock: CreateStockResponse) => void;
}

export const IngredientItem: FC<IngredientItemProps> = ({ productColor,
    productName, packagePrice, productMeasure, productQuantity, _id, setCurrentIngredient, __v, company, createdAt, updatedAt,
    setIsCreatingRecipe, aggregateStock, packageQuantity
}) => {
    const { deleteStockItem } = useFatherContext().stock
    const [isDeleting, setIsDeleting] = useState(false);
    return <div className="border rounded-sm flex justify-between border-gray-300" style={{}}>
        {
            isDeleting && <div className="fixed inset-0 backdrop-blur-md w-full  flex items-center justify-center">

                <div className="border border-gray-200 rounded-md bg-white p-6">
                    <p className="text-gray-800 mb-4">¿Deseas eliminar el ingrediente {productName}?</p>
                    <div>
                        <Button className="w-full mb-4" variant="primary" onClick={() => setIsDeleting(false)}>No</Button>
                        <Button className="w-full" variant="secondary" onClick={() => deleteStockItem(_id)}>Si</Button>

                    </div>

                </div>
            </div>
        }
        <div className="flex flex-col p-4">
            <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-4 rounded-full" style={{ background: productColor }}></div>
                <h3 className="text-lg font-bold">{productName}</h3>
            </div>
            <p className="text-gray-600">Precio: ${packagePrice}</p>
            <p className={`${productQuantity<1?'text-red-900':'text-gray-600'}`}>Cantidad: {productQuantity} {productMeasure}</p>
            <button className="text-blue-500 underline pt-1 text-left" onClick={() => aggregateStock(
                {
                    productColor,
                    productName, packagePrice, productMeasure, productQuantity, _id, __v, company, createdAt, updatedAt, packageQuantity
                }
            )}> Agregar stock</button>
        </div>
        <div className="pr-2 pt-4 flex flex-col gap-2">
            <Button className="cursor-pointer hover:scale-105"
                onClick={() => {
                    setCurrentIngredient({
                        productColor,
                        productName,
                        packagePrice,
                        productMeasure,
                        productQuantity, packageQuantity,
                        __v,
                        _id,
                        company, createdAt, updatedAt
                    })
                    setIsCreatingRecipe()
                }
                }>
                Editar
            </Button>
            <Button onClick={() => setIsDeleting(true)} className="cursor-pointer hover:scale-105" variant="secondary">
                Eliminar
            </Button>

        </div>
    </div >
} 