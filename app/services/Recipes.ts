import { environment } from "./Environment"

export interface Ingredient {
    product: string;
    quantity: number;
}

export interface CreateRecipeProps {
    name: string;
    products: Ingredient[];
}

export interface CreateRecipeResponse {
    _id: string;
    name: string;
    company: string;
    products: Ingredient[];
    createdAt: string;
    updatedAt: string;
    __v: number;
}

export const getRecipes = async (token: string, companyId: string): Promise<CreateRecipeResponse[]> => {
    try {
        const response = await fetch(`${environment.apiUrl}/recipes/${companyId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            }
        })
        if (!response.ok) {
            throw new Error(`Error fetching recipes: ${response.statusText}`);
        }
        const data = await response.json();
        return data
    } catch (error) {
        console.error("Error in getRecipes:", error);
        throw error;
    }
}

export const createRecipe = async (token: string, companyId: string, recipe: CreateRecipeProps): Promise<any> => {
    try {
        const response = await fetch(`${environment.apiUrl}/recipes/${companyId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            },
            body: JSON.stringify(recipe)
        });
        if (!response.ok) {
            throw new Error(`Error creating recipe: ${response.statusText}`);
        }
        const data = await response.json() as CreateRecipeResponse;
        return data;
    } catch (error) {
        console.error("Error in createRecipe:", error);
        throw error;
    }
}

export const updateRecipe = async (token: string, companyId: string, recipeId: string, recipeData: Partial<CreateRecipeProps>): Promise<any> => {
    try {
        const response = await fetch(`${environment.apiUrl}/recipes/${companyId}/${recipeId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            },
            body: JSON.stringify(recipeData)
        });
        if (!response.ok) {
            throw new Error(`Error updating recipe: ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error in updateRecipe:", error);
        throw error;
    }
}

export const deleteRecipe = async (token: string, companyId: string, recipeId: string): Promise<void> => {
    try {
        const response = await fetch(`${environment.apiUrl}/recipes/${companyId}/${recipeId}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "x-token": `${token}`
            }
        });
        if (!response.ok) {
            throw new Error(`Error deleting recipe: ${response.statusText}`);
        }
    } catch (error) {
        console.error("Error in deleteRecipe:", error);
        throw error;
    }
}