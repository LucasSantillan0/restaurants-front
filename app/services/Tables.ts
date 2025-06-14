import { environment } from "./Environment"

export const getTables = async (token: string, companyId: string): Promise<CreateTableResponse[]> => {
    try {
        const response = await fetch(`${environment.apiUrl}/tables/${companyId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        })
        if (!response.ok) {
            throw new Error(`Error fetching tables: ${response.statusText}`);
        }
        const data = await response.json();
        return data
    } catch (error) {
        console.error("Error in getTables:", error);
        throw error;
    }
}

export interface CreateTableProps {
    name: string;
    description: string;
    code: number;
}
export interface CreateTableResponse {
    _id: string;
    name: string;
    company: string;
    description: string;
    code: number;
    createdAt: string;
    updatedAt: string;
    __v: number;
    imageUrl?: string;
}
export const createTable = async (token: string, table: CreateTableProps): Promise<any> => {
    try {
        const response = await fetch(`${environment.apiUrl}/tables`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            },
            body: JSON.stringify(table)
        });
        if (!response.ok) {
            throw new Error(`Error creating table: ${response.statusText}`);
        }
        const data = await response.json() as CreateTableResponse[];
        return data;
    } catch (error) {
        console.error("Error in createTable:", error);
        throw error;
    }
}

export const updateTableImage = async (token: string, tableId: string, imageFile: File) => {
    const formData = new FormData();
    formData.append("image", imageFile);

    const response = await fetch(`${environment.apiUrl}/tables/image/${tableId}`, {
        method: "POST",
        headers: {
            'x-token': token,
        },
        body: formData,
    });

    if (!response.ok) {
        throw new Error("Failed to upload product image");
    }

    return response.json();
}

export const updateTable = async (token: string, tableId: string, tableData: Partial<CreateTableProps>): Promise<any> => {
    try {
        const response = await fetch(`${environment.apiUrl}/tables/${tableId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            },
            body: JSON.stringify(tableData)
        });
        if (!response.ok) {
            throw new Error(`Error updating table: ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error in updateTable:", error);
        throw error;
    }
}
export const deleteTable = async (token: string, tableId: string): Promise<void> => {
    try {
        const response = await fetch(`${environment.apiUrl}/tables/${tableId}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            }
        });
        if (!response.ok) {
            throw new Error(`Error deleting table: ${response.statusText}`);
        }
    } catch (error) {
        console.error("Error in deleteTable:", error);
        throw error;
    }
}
