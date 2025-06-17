import { useState, useEffect } from "react";
import { type CreateProductResponse, getProductsByCompany } from "~/services/Products";

export const useProducts = () => {
    const [isLoadingProducts, setIsLoadingProducts] = useState(true);
    const [products, setProducts] = useState<CreateProductResponse[]>([]);
    useEffect(() => {
        fetchProducts();
    }, [])
    const fetchProducts = async () => {
        try {
            const companyId = localStorage.getItem("companyId");
            if (!companyId) {
                throw new Error("Company ID not found in local storage");
            }
            setIsLoadingProducts(true);
            const response = await getProductsByCompany(companyId);
            if (!response) {
                throw new Error("No products found for the company");
            }
            console.log("Products fetched successfully:", response);
            setIsLoadingProducts(false);
            setProducts(response);
        }
        catch (error) {
            console.error("Error fetching products:", error);
            setIsLoadingProducts(false);

        }
    }
    return {
        isLoadingProducts,
        products,
        fetchProducts
    }
}