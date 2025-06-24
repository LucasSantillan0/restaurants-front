import { useState, useEffect } from "react";
import { type CreateProductResponse, getProductsByCompany } from "~/services/Products";

export const useProducts = () => {
    const [products, setProducts] = useState<CreateProductResponse[]>([]);
    const [isLoadingProducts, setIsLoadingProducts] = useState(true);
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
        products,
        isLoadingProducts,
        fetchProducts
    }


}