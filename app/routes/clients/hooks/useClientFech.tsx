import { useState, useEffect } from "react";
import { type Company, getCompany, getCompanyForClient } from "~/services/Company";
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
        logo: "",
        tokens:0,

    });
    const [filteredProducts, setFilteredProducts] = useState<CreateProductResponse[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [activeCategory, setActiveCategory] = useState<string | null>(null);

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
            const response = await getCompanyForClient('', companyId);
            setCompany(response);
            setCategories(response.categories);
        } catch (error) {
            console.error("Error fetching company:", error);
        }
    }

    useEffect(() => {
        fetchProducts();
        fetchCompany();
    }, [])

    useEffect(() => {
        if (activeCategory) {
            const filtered = products
            .filter(product => product.hasStock)
            .filter(product => product.categories.includes(activeCategory));
            setFilteredProducts(filtered);
        } else {
            setFilteredProducts(products.filter(p => p.hasStock));
        }
    }, [products, activeCategory]);

    return {activeCategory,setActiveCategory, products, company, categories, filteredProducts, setFilteredProducts, fetchProducts, fetchCompany };
}