import { useState } from "react";
import { createNewProduct, getProductsByCompany, updateProduct, type CreateProductResponse } from "~/services/Products";
import { LoadingSpinner } from "../common/LoadingSpinner";
import { Button } from "../common/Button";
import { GrayScreen } from "../common/grayScreen";
import { ProductItem } from "./productItem";
import { Input } from "../common/Input";
import { Label } from "../common/Label";
import { useFatherContext } from "../common/hooks/useFatherContext";
import { IngredientForm } from "./ingredientForm";
import type { CreateStockProps, CreateStockResponse } from "~/services/Stock";
import { IngredientItem } from "./ingredientItem";
import { StockForm } from "./stockForm";
import type { CreateRecipeResponse } from "~/services/Recipes";
import { RecipeForm } from "./recipeForm";




export default function Products() {
    const { products, fetchProducts, isLoadingProducts } = useFatherContext().products
    type Page = "products" | "recipe" | "stock";
    const [currentPage, setCurrentPage] = useState<Page>("products");
    const [isModifying, setIsModifying] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [existingProductId, setExistingProductId] = useState<string | null>(null);
    const initialProduct: CreateProductResponse = {
        _id: "",
        company: "",
        name: "",
        description: "",
        price: 0,
        categories: [],
        hasStock: true,
        imageUrl: "",
        recipe: ""
    };
    const [newProduct, setNewProduct] = useState<CreateProductResponse>(initialProduct);
    const [isCreatingIngredient, setIsCreatingIngredient] = useState(false);
    const [isCreatingRecipe, setIsCreatingRecipe] = useState(false);

    const { createNewRecipe, updateExistingRecipe, recipes, deleteExistingRecipe } = useFatherContext().recipes
    const { stock, fetchStock, addProductStock } = useFatherContext().stock;
    const [currentIngredient, setCurrentIngredient] = useState<CreateStockResponse | null>(null);
    const [currentStockIngredient, setCurrentStockIngredient] = useState<CreateStockResponse | null>(null);
    const [currentRecipe, setCurrentRecipe] = useState<CreateRecipeResponse | null>(null);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = event.target;
        setNewProduct((prev) => {
            let newValue: any = value;
            if (name === "price") {
                newValue = Number(value);
            }
            if (name === "categories") {
                newValue = value.split(",").map((cat) => cat.trim());
            }
            return {
                ...prev,
                [name]: newValue,
            };
        });
    };

    const handleEditProduct = (product: CreateProductResponse) => {
        setNewProduct(product);
        setIsModifying(true);
        setIsEditing(true);
        setExistingProductId(product._id);
    }
    const submitNewProduct = async (event: React.FormEvent<HTMLFormElement>) => {
        const token = localStorage.getItem("token") as string;
        const response = await createNewProduct(token, newProduct);
        if (!response) {
            alert("Error al crear el producto. Por favor, inténtalo de nuevo.");
            throw new Error("Failed to create product");
        }
        console.log("Product created successfully:", response);

    }
    const submitExistingProduct = async (event: React.FormEvent<HTMLFormElement>) => {
        const token = localStorage.getItem("token") as string;
        const response = await updateProduct(token, existingProductId as string, newProduct);
        if (!response) {
            alert("Error al crear el producto. Por favor, inténtalo de nuevo.");
            throw new Error("Failed to create product");
        }
        console.log("Product created successfully:", response);
    }

    const submitProduct = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!newProduct) {
            console.error("New product data is not set");
            return;
        }
        const token = localStorage.getItem("token");
        if (!token) {
            console.error("Token not found in local storage");
            return;
        }
        setIsSaving(true);
        try {
            if (isEditing) {
                await submitExistingProduct(event);
            } else {
                await submitNewProduct(event);
            }
        }
        catch (error) {
            console.error("Error creating product:", error);
            alert("Error al crear el producto. Por favor, inténtalo de nuevo.");
            return;
        }
        setExistingProductId(null);
        setNewProduct(initialProduct);
        setIsModifying(false);
        setIsSaving(false);
        fetchProducts();
    }


    return (
        <div className="w-full min-h-screen flex flex-row max-md:flex-col ">
            <aside className=" border-gray-200 w-64 h-full bg-white p-4 flex flex-col gap-4 mt-6 text-left items-start max-md:w-full max-md:flex-row">
                <button
                    onClick={() => setCurrentPage("products")}
                    className={` h-12 w-full text-left ml-12 border-l cursor-pointer transition-all duration-150 
                        max-md:m-0
                    ${currentPage === 'products' ? "text-gray-800 border-red-400 pl-4 " : "text-gray-400 border-0  border-transparent"}`}>Productos</button>
                <button
                    onClick={() => setCurrentPage("recipe")}
                    className={` h-12  w-full text-left ml-12 border-l cursor-pointer transition-all duration-150 
                           max-md:m-0
                    ${currentPage === 'recipe' ? "text-gray-800 border-red-400 pl-4 " : "text-gray-400 border-0 border-transparent"}`}>Recetas</button>
                <button
                    onClick={() => setCurrentPage("stock")}
                    className={` h-12  w-full text-left ml-12 border-l cursor-pointer transition-all duration-150 
                           max-md:m-0
                    ${currentPage === 'stock' ? "text-gray-800 border-red-400 pl-4 " : "text-gray-400 border-0 border-transparent"}`}>Ingredientes</button>
            </aside>
            {
                currentPage === "products" && (
                    <div className="relative min-h-screen flex flex-col items-center  pt-6 w-full">

                        <LoadingSpinner isLoading={isLoadingProducts} />
                        <div className=" w-full px-2 flex flex-col items-start justify-start gap-4 max-md:px-2">

                            {products.length > 0 &&
                                products.map((product) => (
                                    <ProductItem afterEdit={() => { fetchProducts() }} handleEdit={handleEditProduct} key={product._id} {...product} />
                                ))}
                        </div>
                        <Button onClick={() => {
                            setIsEditing(false);
                            setIsModifying(!isModifying)
                            setNewProduct(initialProduct)
                        } 
                        } className="mt-4 mb-6">
                            Agregar comida
                        </Button>

                        {!products.length && !isLoadingProducts && (
                            <div className="text-center">
                                <p className="text-gray-500">No hay productos aún.</p>
                            </div>
                        )}

                        <GrayScreen isVisible={isModifying} onClose={() => setIsModifying(false)}>
                            <form onSubmit={submitProduct} className="flex flex-col gap-4 w-96 mx-auto h-fit bg-white px-3 py-3.5 mt-24 shadow rounded-md max-sm:w-11/12">
                                <Label htmlFor="name">
                                    Nombre:
                                    <Input onChange={handleInputChange} id="name" required name="name" value={newProduct?.name}></Input>
                                </Label>
                                <Label htmlFor="price">
                                    Precio:
                                    <Input onChange={handleInputChange} value={newProduct?.price} id="price" type="number" name="price" required></Input>
                                </Label>
                                <Label htmlFor="categories">
                                    Categorías (separadas por comas):
                                    <Input onChange={handleInputChange} value={newProduct?.categories} id="categories" name="categories" required></Input>
                                </Label>
                                <Label htmlFor="description">
                                    Descripción:
                                    <textarea className="outline-0 border border-gray-300 rounded-md p-2 focus:border-red-500 focus:ring-red-500 height-48 w-full "
                                        rows={5}
                                        onChange={handleInputChange} value={newProduct?.description} id="description" name="description" required></textarea>
                                </Label>
                                <Label>
                                    Receta:
                                    <select className="border border-gray-300 rounded-md p-2" name="recipe" id="recipe" value={newProduct.recipe} onChange={handleInputChange}>
                                        <option > Seleccione una receta</option>
                                        {
                                            recipes.map((recipe) => (
                                                <option key={recipe._id} value={recipe._id}>{recipe.name}</option>
                                            ))
                                        }
                                    </select>
                                </Label>

                                <Button type="submit" className="mt-4" disabled={isSaving} >
                                    {
                                        isLoadingProducts ? "Guardando" : isEditing ? "Actualizar" :
                                            "Guardar"}
                                </Button>
                            </form>
                        </GrayScreen>
                    </div >
                )
            }
            {currentPage === "recipe" && (<div className="w-full">
                <div className="p-4">
                    <RecipeForm createRecipe={createNewRecipe} updateRecipe={updateExistingRecipe} currentRecipe={currentRecipe} ingredients={stock} isOpen={isCreatingRecipe} onClose={() => {
                        setCurrentRecipe(null);
                        setIsCreatingRecipe(false)
                    }} />
                    <div className="w-full">
                        <Button onClick={() => setIsCreatingRecipe(true)} className="w-full max-w-48 mb-2">Crear receta</Button>

                        {
                            recipes.map((recipe) => (
                                <div className="w-full max-w-2xl border border-gray-300 p-4 rounded-md mb-4 flex justify-between items-start" key={recipe._id}>
                                    <div className="mt-4 text-lg ">

                                        <span>{recipe.name}</span>
                                    </div>
                                    <div className="flex gap-2 flex-col">
                                        <Button onClick={() => {
                                            setCurrentRecipe(recipe);
                                            setIsCreatingRecipe(true);
                                        }}>Editar</Button>
                                        <Button variant="secondary"
                                            onClick={async () => {
                                                if (confirm("¿Estás seguro de que quieres eliminar esta receta?")) {
                                                    try {
                                                        await deleteExistingRecipe(recipe._id);

                                                    } catch (error) {
                                                        console.error("Error deleting recipe:", error);
                                                        alert("Error al eliminar la receta");
                                                    }
                                                }
                                            }}
                                        >Eliminar</Button>
                                    </div>

                                </div>))
                        }
                    </div>
                </div>

            </div>)}
            {currentPage === "stock" && (<div className="w-full">
                <div className="w-full flex flex-col justify-center gap-2 p-4">
                    <IngredientForm setCurrentIngredient={setCurrentIngredient} currentIngredient={currentIngredient} isVisible={isCreatingIngredient} close={() => {
                        setIsCreatingIngredient(false)

                    }} />
                    <StockForm updateIngredientStock={addProductStock} fetchStock={fetchStock} stock={currentStockIngredient}
                        closeForm={() => { setCurrentStockIngredient(null) }} isVisible={currentIngredient !== null}></StockForm>
                    <div className="flex flex-row gap-4 items-center">
                        <Button className="w-full max-w-48" onClick={() => setIsCreatingIngredient(true)}>Crear ingrediente</Button>
                    </div>
                    {
                        stock.length > 0 && stock.map((ingredient) => (
                            <IngredientItem aggregateStock={() => setCurrentStockIngredient(ingredient)} setIsCreatingRecipe={() => setIsCreatingIngredient(true)} setCurrentIngredient={setCurrentIngredient}{...ingredient} key={ingredient._id}></IngredientItem>))
                    }
                </div>
            </div>)}
        </div>

    );
}