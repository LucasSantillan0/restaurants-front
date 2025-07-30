import { environment } from "./Environment"

export interface SaleItem {
    product: string;
    quantity: number;
    price: number;
    name: string;
}

export interface SaleResponse {
    _id: string;
    company: string;
    products: {id:string, quantity:number}[];
    total: number;
    createdAt: string;
    updatedAt: string;
    method: string;
}

export interface GetSalesParams {
    startDate?: string;
    endDate?: string;
}

export const getSales = async (token: string, companyId: string, params?: GetSalesParams): Promise<SaleResponse[]> => {
    try {
        let url = `${environment.apiUrl}/sales/${companyId}`;

        // Add query parameters if provided
        if (params?.startDate || params?.endDate) {
            const searchParams = new URLSearchParams();
            if (params.startDate) {
                searchParams.append('startDate', params.startDate);
            }
            if (params.endDate) {
                searchParams.append('endDate', params.endDate);
            }
            url += `?${searchParams.toString()}`;
        }

        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`Error fetching sales: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error in getSales:", error);
        throw error;
    }
}
export const getSalesPdf = async (token: string, companyId: string, params?: GetSalesParams) => {
    try {
        let url = `${environment.apiUrl}/sales/pdf/${companyId}`;

        // Add query parameters if provided
        if (params?.startDate || params?.endDate) {
            const searchParams = new URLSearchParams();
            if (params.startDate) {
                searchParams.append('startDate', params.startDate);
            }
            if (params.endDate) {
                searchParams.append('endDate', params.endDate);
            }
            url += `?${searchParams.toString()}`;
        }

        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`Error fetching sales: ${response.statusText}`);
        }

        return response.blob(); 
    } catch (error) {
        console.error("Error in getSales:", error);
        throw error;
    }
}
export const getSalesInsights = async (token: string, companyId: string, params?: GetSalesParams) => {
    try {
        let url = `${environment.apiUrl}/sales/insights/${companyId}`;

        // Add query parameters if provided
        if (params?.startDate || params?.endDate) {
            const searchParams = new URLSearchParams();
            if (params.startDate) {
                searchParams.append('startDate', params.startDate);
            }
            if (params.endDate) {
                searchParams.append('endDate', params.endDate);
            }
            url += `?${searchParams.toString()}`;
        }

        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`Error fetching sales: ${response.statusText}`);
        }

        
        return response;
    } catch (error) {
        console.error("Error in getSales:", error);
        throw error;
    }
}