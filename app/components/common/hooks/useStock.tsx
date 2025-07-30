import { useEffect, useState } from "react";
import { addStock, createStock, deleteStock, getStock, updateStock, type CreateStockProps, type CreateStockResponse } from "~/services/Stock";

export const useStock = () => {
    const [stock, setStock] = useState<CreateStockResponse[]>([]);
    const [isLoadingStock, setIsLoadingStock] = useState(true);

    useEffect(() => {
        fetchStock();
    }, []);

    const fetchStock = async () => {
        const companyId = localStorage.getItem("companyId");
        if (!companyId) {
            throw new Error("Company ID not found in local storage");
        }
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("Token not found in local storage");
        }
        setIsLoadingStock(true);
        try {
            const response = await getStock(token, companyId);
            setStock(response);
        } catch (error) {
            console.error("Error fetching stock:", error);
        } finally {
            setIsLoadingStock(false);
        }
    };

    const createNewStock = async (stock: CreateStockProps) => {
        const companyId = localStorage.getItem("companyId");
        if (!companyId) {
            throw new Error("Company ID not found in local storage");
        }
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("Token not found in local storage");
        }
        try {
            const response = await createStock(token, companyId, stock);
            setStock((prevStock) => [...prevStock, response]);
            return response;
        } catch (error) {
            console.error("Error creating stock:", error);
            throw error;
        }
    }
    const updateIngredientStock = async (stockId: string, stockData: Partial<CreateStockProps>) => {
        const companyId = localStorage.getItem("companyId");
        if (!companyId) {
            throw new Error("Company ID not found in local storage");
        }
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("Token not found in local storage");
        }
        try {
            const response = await updateStock(token, companyId, stockId, stockData);
            setStock((prevStock) => prevStock.map(item => item._id === stockId ? { ...item, ...stockData } : item));

            return response;
        } catch (error) {
            console.error("Error updating stock:", error);
            throw error;
        }
    }

    const addProductStock = async (stockId: string, quantity: number) => {
        const companyId = localStorage.getItem("companyId");
        if (!companyId) {
            throw new Error("Company ID not found in local storage");
        }
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("Token not found in local storage");
        }
        try {
            const response = await addStock(token, companyId, stockId, quantity);
            setStock((prevStock) => prevStock.map(item => item._id === stockId ? { ...item, productQuantity: item.productQuantity + quantity } : item));

            return response;
        } catch (error) {
            console.error("Error updating stock:", error);
            throw error;
        }
    }

    const deleteStockItem = async (stockId: string) => {
        const companyId = localStorage.getItem("companyId");
        if (!companyId) {
            throw new Error("Company ID not found in local storage");
        }
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("Token not found in local storage");
        }
        try {
            await deleteStock(token, companyId, stockId);
            setStock((prevStock) => prevStock.filter(item => item._id !== stockId));
        }
        catch (error) {
            console.error("Error deleting stock item:", error);
            throw error;
        }

    }

    return {
        stock,
        isLoadingStock,
        fetchStock,
        createNewStock,
        updateIngredientStock,
        deleteStockItem,
        addProductStock
    };
}