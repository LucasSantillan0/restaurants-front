import { use, useEffect, useState, type FC } from "react";
import { GrayScreen } from "../common/grayScreen";
import type { CreateStockResponse } from "~/services/Stock";
import type { CreateRecipeProps, CreateRecipeResponse } from "~/services/Recipes";
import { Button } from "../common/Button";
import { Input } from "../common/Input";
import { Label } from "../common/Label";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

export interface RecipeFormProps {
    isOpen: boolean;
    onClose: () => void;
    ingredients: CreateStockResponse[];
    currentRecipe: CreateRecipeResponse | null;
    createRecipe: (recipe: CreateRecipeProps) => Promise<void>;
    updateRecipe: (recipeId: string, recipeData: Partial<CreateRecipeProps>) => Promise<void>;
}


export const RecipeForm: FC<RecipeFormProps> = (
    {
        isOpen,
        onClose,
        ingredients,
        currentRecipe,
        createRecipe,
        updateRecipe
    }
) => {
    const [currentIngredient, setCurrentIngredient] = useState<CreateStockResponse | null>(null);
    const [currentIngredients, setCurrentIngredients] = useState<{ ingredient: CreateStockResponse, quantity: number }[]>(
        currentRecipe
            ? currentRecipe.products
                .map(ingredient => {
                    const foundIngredient = ingredients.find(item => item._id === ingredient.product);
                    if (!foundIngredient) return null;
                    return {
                        ingredient: foundIngredient,
                        quantity: ingredient.quantity
                    };
                })
                .filter((item): item is { ingredient: CreateStockResponse; quantity: number } => item !== null)
            : []
    );
    const [currentQuantity, setCurrentQuantity] = useState<number>(0);
    const [name, setName] = useState<string>(currentRecipe ? currentRecipe.name : "");
    useEffect(() => {
        if (currentRecipe) {
            setName(currentRecipe.name);
            setCurrentIngredients(
                currentRecipe.products
                    .map(product => {
                        const foundIngredient = ingredients.find(item => item._id === product.product);
                        if (!foundIngredient) return null;
                        return {
                            ingredient: foundIngredient,
                            quantity: product.quantity
                        };
                    })
                    .filter((item): item is { ingredient: CreateStockResponse; quantity: number } => item !== null)
            );
        } else {
            setName("");
            setCurrentIngredients([]);
        }
    }, [currentRecipe]);

    if (!isOpen) return null;

    return (

        <GrayScreen isVisible={true} className="w-full h-full flex justify-center items-start  z-5 max-md:px-4 " onClose={() => {
            setCurrentIngredient(null);
            setCurrentIngredients([]);
            setCurrentQuantity(0);
            onClose()
        }}>
            <form className="bg-white border border-gray-300 p-4 rounded-md mt-48  max-w-11/12"
                onSubmit={async (e) => {
                    e.preventDefault();
                    if (!currentIngredients.length || !name) {
                        return;
                    }
                    const recipeData: CreateRecipeProps = {
                        name: name,
                        products: currentIngredients.map(item => ({
                            product: item.ingredient._id,
                            quantity: item.quantity
                        }))
                    };
                    try {
                        if (currentRecipe) {
                            await updateRecipe(currentRecipe._id, recipeData);
                        } else {
                            await createRecipe(recipeData);
                        }
                        setCurrentIngredient(null);
                        setCurrentIngredients([]);
                        setCurrentQuantity(0);
                        onClose();
                    }
                    catch (error) {
                        console.error("Error saving recipe:", error);
                        alert("Error al guardar la receta");
                    }

                }}
            >
                <Label className="mb-2" htmlFor="name">
                    Nombre de la receta:
                    <Input placeholder="Café con leche" id="name" name="name" value={name} onChange={e => setName(e.target.value)} ></Input>
                </Label>
                <div className="flex flex-col  gap-4 mb-2 max-h-80 overflow-y-scroll">
                    {
                        currentIngredients.map((ingredient) => (

                            <div key={ingredient.ingredient._id} className="bg-gray-100 p-2 rounded-md">
                                <span>
                                    {ingredient.ingredient.productName} - {ingredient.quantity}{ingredient.ingredient.productMeasure}
                                </span>
                                <button className="ml-2" onClick={() => {
                                    setCurrentIngredients(currentIngredients.filter(item => item.ingredient._id !== ingredient.ingredient._id));
                                }}><FontAwesomeIcon icon={faTrash} color="#fb2c36"  className="cursor-pointer"/> </button>
                            </div>
                        ))
                    }
                </div>
                <div className="flex flex-col gap-2 mb-4 items-center">

                    <select value={currentIngredient?._id || ''} className="border border-gray-400 p-2 rounded-sm focus:outline-0 text-md box-border h-12 w-full" name="ingredient" id="ingredient" onChange={(e) => {
                        setCurrentIngredient(ingredients.find(ingredient => ingredient._id === e.target.value) || null);
                    }}>
                        <option value="" disabled hidden> Seleccione un ingrediente </option>
                        {
                            ingredients
                                .filter(ingrediend => !currentIngredients.some(item => item.ingredient._id === ingrediend._id))
                                .map((ingredient) => (
                                    <option className="" key={ingredient._id} value={ingredient._id}>
                                        {ingredient.productName}
                                    </option>
                                ))
                        }
                    </select>
                    <div className="relative ">

                        <input onChange={e => {
                            setCurrentQuantity(
                                Number.isNaN(parseFloat(e.target.value)) ? 0 : parseFloat(e.target.value)
                            )
                        }} value={currentQuantity} type="number" step="0.01" className="border border-gray-400 rounded-sm focus:outline-red-400 p-2 text-md  box-border h-12" name="quantity" placeholder="Cantidad" />
                        <div className="absolute right-0 top-0 h-full flex items-center w-fit px-2 justify-center border-l border-gray-400">
                            <span>
                                {currentIngredient?.productMeasure}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="w-full flex justify-end gap-2">
                    <Button variant="secondary" onClick={() => {
                        if (!currentIngredient || currentQuantity <= 0) {
                            return
                        }
                        setCurrentIngredients([...currentIngredients, { ingredient: currentIngredient, quantity: currentQuantity }]);
                        setCurrentIngredient(null);
                        setCurrentQuantity(0);
                    }} type="button" className="" >Agregar ingrediente</Button>
                </div>
                <Button type="submit" className="mt-8 w-full disabled:opacity-50" disabled={
                    !currentIngredients.length || !name
                }> Guardar</Button>
            </form>
        </GrayScreen>
    );
}