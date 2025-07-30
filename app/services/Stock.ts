import { environment } from "./Environment"

export interface CreateStockProps {
    productName: string;
    packagePrice: number;
    packageQuantity: number;
    productQuantity: number;
    productColor: string;
    productMeasure: string;
}

export interface CreateStockResponse {
    _id: string;
    productName: string;
    packagePrice: number;
    packageQuantity: number;
    productQuantity: number;
    productColor: string;
    productMeasure: string;
    company: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
}

export const getStock = async (token: string, companyId: string): Promise<CreateStockResponse[]> => {
    try {
        const response = await fetch(`${environment.apiUrl}/stock/${companyId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            }
        })
        if (!response.ok) {
            throw new Error(`Error fetching stock: ${response.statusText}`);
        }
        const data = await response.json();
        return data
    } catch (error) {
        console.error("Error in getStock:", error);
        throw error;
    }
}

export const createStock = async (token: string, companyId: string, stock: CreateStockProps): Promise<any> => {
    try {
        const response = await fetch(`${environment.apiUrl}/stock/${companyId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            },
            body: JSON.stringify(stock)
        });
        if (!response.ok) {
            throw new Error(`Error creating stock: ${response.statusText}`);
        }
        const data = await response.json() as CreateStockResponse;
        return data;
    } catch (error) {
        console.error("Error in createStock:", error);
        throw error;
    }
}

export const updateStock = async (token: string, companyId: string, stockId: string, stockData: Partial<CreateStockProps>): Promise<any> => {
    try {
        const response = await fetch(`${environment.apiUrl}/stock/${companyId}/${stockId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            },
            body: JSON.stringify(stockData)
        });
        if (!response.ok) {
            throw new Error(`Error updating stock: ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error in updateStock:", error);
        throw error;
    }
}

export const addStock = async (token: string, companyId: string, stockId: string, quantity:number): Promise<any> => {
    try {
        const response = await fetch(`${environment.apiUrl}/stock/add/${companyId}/${stockId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            },
            body: JSON.stringify({quantity})
        });
        if (!response.ok) {
            throw new Error(`Error updating stock: ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error in updateStock:", error);
        throw error;
    }
}

export const deleteStock = async (token: string, companyId: string, stockId: string): Promise<void> => {
    try {
        const response = await fetch(`${environment.apiUrl}/stock/${companyId}/${stockId}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            }
        });
        if (!response.ok) {
            throw new Error(`Error deleting stock: ${response.statusText}`);
        }
    } catch (error) {
        console.error("Error in deleteStock:", error);
        throw error;
    }
}