import { environment } from "./Environment";



export const getProductsByCompany = async (companyId: string) => {
    const response = await fetch(`${environment.apiUrl}/products/${companyId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }

    return response.json() as Promise<CreateProductResponse[]>;
}

export interface CreateProductProps {
    name: string;
    price: number;
    description: string;
    categories: string[];
}
export interface CreateProductResponse {
    _id: string;
    company: string;
    name: string;
    description: string;
    price: number;
    categories: string[];
    hasStock: boolean;
    recipe: string
    imageUrl?: string;
}

export const createNewProduct = async (token: string, data: CreateProductProps) => {
    const response = await fetch(`${environment.apiUrl}/products`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            'x-token': token,
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("Failed to create product");
    }

    return response.json() as Promise<CreateProductResponse>;
}

export const updateProduct = async (token: string, productId: string, data: CreateProductProps & { hasStock: boolean }) => {
    const response = await fetch(`${environment.apiUrl}/products/${productId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            'x-token': token,
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("Failed to update product");
    }

    return response.json() as Promise<CreateProductResponse>;
}

export const updateProductImage = async (token: string, productId: string, imageFile: File) => {
    const formData = new FormData();
    formData.append("image", imageFile);

    const response = await fetch(`${environment.apiUrl}/products/image/${productId}`, {
        method: "POST",
        headers: {
            'x-token': token,
        },
        body: formData,
    });

    if (!response.ok) {
        throw new Error("Failed to upload product image");
    }

    return response.json() as Promise<CreateProductResponse>;
}

export const deleteProduct = async (token: string, productId: string,) => {
    const response = await fetch(`${environment.apiUrl}/products/${productId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            'x-token': token,
        },

    });

    if (!response.ok) {
        throw new Error("Failed to update product");
    }

    return response.json() as Promise<CreateProductResponse>;
}