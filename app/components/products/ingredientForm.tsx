import { useState, type SetStateAction, type Dispatch, useEffect } from "react";
import { Button } from "../common/Button"
import { GrayScreen } from "../common/grayScreen"
import { useFatherContext } from "../common/hooks/useFatherContext"
import { Input } from "../common/Input"
import * as Color from 'react-color';
import { updateStock, type CreateStockProps, type CreateStockResponse } from "~/services/Stock";

export const IngredientForm = ({
    isVisible,
    close,
    currentIngredient,
    setCurrentIngredient
}: {
    currentIngredient?: CreateStockResponse | null;
    setCurrentIngredient: Dispatch<SetStateAction<CreateStockResponse | null>>;
    isVisible: boolean;
    close: () => void;
}) => {
    const { createNewStock, fetchStock, updateIngredientStock } = useFatherContext().stock
    const { CirclePicker } = Color

    const [ingredientState, setIngredientState] = useState<CreateStockProps>({
        productName: currentIngredient?.productName || "",
        packagePrice: currentIngredient?.packagePrice || 0,
        productColor: currentIngredient?.productColor || "#FFF",
        productQuantity: currentIngredient?.productQuantity || 0,
        productMeasure: currentIngredient?.productMeasure || "kg",
        packageQuantity: currentIngredient?.packageQuantity || 0
    });

    useEffect(() => {
        if (currentIngredient) {
            setIngredientState({
                productName: currentIngredient.productName,
                packagePrice: currentIngredient.packagePrice,
                productColor: currentIngredient.productColor,
                productQuantity: currentIngredient.productQuantity,
                productMeasure: currentIngredient.productMeasure,
                packageQuantity: currentIngredient.packageQuantity
            });
        } else {
            setIngredientState({
                productName: "",
                packagePrice: 0,
                productColor: "#FFF",
                productQuantity: 0,
                productMeasure: "kg",
                packageQuantity: 0
            });
        }
    }, [currentIngredient]);

    return <GrayScreen isVisible={isVisible} className="w-full h-full flex justify-center items-center z-5  max-md: px-4" onClose={() => {
        setCurrentIngredient(null);
        close();
    }}>
        <div className="bg-white p-6 rounded-lg border w-full max-w-md transition-colors duration-300" style={{ borderColor: ingredientState.productColor }}>
            <h2 className="text-xl font-bold mb-4">{currentIngredient?._id ? `Editar ingrediente` : "Crear ingrediente"}</h2>
            <form onSubmit={async (e) => {
                e.preventDefault();
                try {
                    if (!currentIngredient) {

                        await createNewStock({
                            productName: ingredientState.productName,
                            packagePrice: ingredientState.packagePrice,
                            productColor: ingredientState.productColor,
                            packageQuantity: ingredientState.packageQuantity,
                            productQuantity: 0,
                            productMeasure: ingredientState.productMeasure
                        });
                    }
                    else {
                        await updateIngredientStock(currentIngredient?._id || "", {
                            productColor: ingredientState.productColor,
                            productName: ingredientState.productName,
                            packagePrice: ingredientState.packagePrice,
                            productQuantity: ingredientState.productQuantity,
                            productMeasure: ingredientState.productMeasure,
                            packageQuantity: ingredientState.packageQuantity
                        })
                    }
                    close();
                    await fetchStock();

                } catch (error) {
                    alert("Error al crear el ingrediente. Por favor, inténtalo de nuevo más tarde.");
                }
                finally {
                    setCurrentIngredient(() => null);
                    setIngredientState({
                        productName: "",
                        packagePrice: 0,
                        productColor: "#FFF",
                        productQuantity: 0,
                        productMeasure: "kg",
                        packageQuantity: 0
                    });
                }

            }}>

                <div className="mb-4" >
                    <label className="block text-gray-700 mb-2" >Nombre del ingrediente</label>
                    <Input
                        value={ingredientState.productName}
                        onChange={(e) => {
                            setIngredientState(state => ({ ...state, productName: e.target.value }))
                        }} type="text" className="w-full p-2 border border-gray-300 rounded" name="ingredientName" required />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Cantidad por paquete</label>
                    <Input
                        value={ingredientState.packageQuantity}
                        onChange={(e) => {
                            setIngredientState(state => ({ ...state, packageQuantity: parseFloat(e.target.value) }))
                        }} type="number" step="0.01" className="w-full p-2 border border-gray-300 rounded" required />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Precio por paquete</label>
                    <Input
                        value={ingredientState.packagePrice}
                        onChange={(e) => {
                            setIngredientState(state => ({ ...state, packagePrice: parseFloat(e.target.value) }))
                        }} type="number" className="w-full p-2 border border-gray-300 rounded" required />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Unidad</label>
                    <select
                        value={ingredientState.productMeasure}
                        onChange={(e) => {
                            setIngredientState(state => ({ ...state, productMeasure: e.target.value }))
                        }}
                        className="w-full p-2 border border-gray-300 rounded outline-none focus:border-red-500 focus:ring-red-500" name="ingredientMeasure" required>
                        <option value="kg">Kg</option>
                        <option value="g">Gramo</option>
                        <option value="l">Litro</option>
                        <option value="ml">Mililitro</option>
                        <option value="unidad">Unidad</option>
                    </select>
                </div>
                <div className="mb-4  flex flex-col justify-center items-center">
                    <CirclePicker color={ingredientState.productColor} onChange={(col) => { setIngredientState(state => ({ ...state, productColor: col.hex })) }} className="" ></CirclePicker>
                </div>
                <Button type="submit" className="w-full">Guardar</Button>
            </form>
        </div>
    </GrayScreen>
}