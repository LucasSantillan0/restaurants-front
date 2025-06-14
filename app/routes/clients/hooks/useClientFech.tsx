import { useState, useEffect } from "react";
import { type Company, getCompany } from "~/services/Company";
import { type CreateProductResponse, getProductsByCompany } from "~/services/Products";

export const useClientFetch = () => {
    const [products, setProducts] = useState<CreateProductResponse[]>([]);
    const [company, setCompany] = useState<Company>({
        _id: "",
        name: "",
        description: "",
        categories: [],
        email: "",
        isActive: false,
        password: "",
        logo: ""
    });
    const fetchProducts = async () => {
        const companyId = new URL(window.location.href).searchParams.get("companyId");
        if (!companyId) {
            throw new Error("Company ID is required");
        }
        try {
            const response = await getProductsByCompany(companyId);
            setProducts(response);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    }
    const fetchCompany = async () => {
        const companyId = new URL(window.location.href).searchParams.get("companyId");
        if (!companyId) {
            throw new Error("Company ID is required");
        }
        try {
            const response = await getCompany('', companyId);
            setCompany(response);

        } catch (error) {
            console.error("Error fetching company:", error);
        }
    }
    useEffect(() => {
        fetchProducts();
        fetchCompany();
    }, [])

    return { products, company};
}