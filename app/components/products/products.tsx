import { useEffect, useState } from "react";
import { createNewProduct, getProductsByCompany, updateProduct, type CreateProductResponse } from "~/services/Products";
import { LoadingSpinner } from "../common/LoadingSpinner";
import { Button } from "../common/Button";
import { GrayScreen } from "../common/grayScreen";
import { ProductItem } from "./productItem";
import { Input } from "../common/Input";
import { Label } from "../common/Label";

export default function Products() {
    const [products, setProducts] = useState<CreateProductResponse[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModifying, setIsModifying] = useState(false);
    const [isCreating, setIsCreating] = useState(false);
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
        imageUrl: ""
    };
    const [newProduct, setNewProduct] = useState<CreateProductResponse>(initialProduct);
    useEffect(() => {
        fetchProducts();
    }, [])
    const fetchProducts = async () => {
        try {
            const companyId = localStorage.getItem("companyId");
            if (!companyId) {
                throw new Error("Company ID not found in local storage");
            }
            setIsLoading(true);
            const response = await getProductsByCompany(companyId);
            if (!response) {
                throw new Error("No products found for the company");
            }
            console.log("Products fetched successfully:", response);
            setIsLoading(false);
            setProducts(response);
        }
        catch (error) {
            console.error("Error fetching products:", error);
            setIsLoading(false);

        }
    }


    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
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
        <div className="relative min-h-screen flex flex-col items-center justify-start pt-6 ">
            <LoadingSpinner isLoading={isLoading} />
            <div className=" w-full px-16 flex flex-col gap-4 max-md:px-2">

                {products.length > 0 &&
                    products.map((product) => (
                        <ProductItem afterEdit={() => {fetchProducts()}} handleEdit={handleEditProduct} key={product._id} {...product} />
                    ))}
            </div>
            {!products.length && !isLoading && (
                <div className="text-center">
                    <p className="text-gray-500">No hay productos aún.</p>
                </div>
            )}
            <Button onClick={() => setIsModifying(!isModifying)} className="mt-4 mb-6">
                Agregar comida
            </Button>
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
                    <Label htmlFor="description">
                        Descripción:
                        <Input onChange={handleInputChange} value={newProduct?.description} id="description" name="description" required></Input>
                    </Label>
                    <Label htmlFor="categories">
                        Categorías (separadas por comas):
                        <Input onChange={handleInputChange} value={newProduct?.categories} id="categories" name="categories" required></Input>
                    </Label>
                    <Button type="submit" className="mt-4" disabled={isSaving } >
                        {
                            isLoading ? "Guardando" : isEditing ? "Actualizar" :
                                "Guardar"}
                    </Button>
                </form>
            </GrayScreen>
        </div >
    );
}