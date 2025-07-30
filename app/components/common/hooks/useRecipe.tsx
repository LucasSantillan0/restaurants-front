import { useEffect, useState } from "react";
import { createRecipe, deleteRecipe, getRecipes, updateRecipe, type CreateRecipeProps, type CreateRecipeResponse } from "~/services/Recipes";

export const useRecipes = () => {
    const [recipes, setRecipes] = useState<CreateRecipeResponse[]>([]);
    const [isLoadingRecipes, setIsLoadingRecipes] = useState(true);

    useEffect(() => {
        fetchRecipes();
    }, []);

    const fetchRecipes = async () => {
        const companyId = localStorage.getItem("companyId")
        if (!companyId) {
            throw new Error("Company ID not found in local storage");
        }
        const token = localStorage.getItem("token")
        if (!token) {
            throw new Error("Token not found in local storage");
        }
        setIsLoadingRecipes(true);
        try {
            const response = await getRecipes(token, companyId);
            setRecipes(response);
        } catch (error) {
            console.error("Error fetching recipes:", error);
        } finally {
            setIsLoadingRecipes(false);
        }
    };

    const createNewRecipe = async (recipe: CreateRecipeProps) => {
        const companyId = localStorage.getItem("companyId");
        if (!companyId) {
            throw new Error("Company ID not found in local storage");
        }
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("Token not found in local storage");
        }
        try {
            const response = await createRecipe(token, companyId, recipe);
            setRecipes((prevRecipes) => [...prevRecipes, response]);
            return response;
        } catch (error) {
            console.error("Error creating recipe:", error);
            throw error;
        }
    }

    const updateExistingRecipe = async (recipeId: string, recipeData: Partial<CreateRecipeProps>) => {
        const companyId = localStorage.getItem("companyId");
        if (!companyId) {
            throw new Error("Company ID not found in local storage");
        }
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("Token not found in local storage");
        }
        try {
            const response = await updateRecipe(token, companyId, recipeId, recipeData);
            setRecipes((prevRecipes) => prevRecipes.map(recipe => recipe._id === recipeId ? response : recipe));
            return response;
        } catch (error) {
            console.error("Error updating recipe:", error);
            throw error;
        }
    }

    const deleteExistingRecipe = async (recipeId: string) => {
        const companyId = localStorage.getItem("companyId");
        if (!companyId) {
            throw new Error("Company ID not found in local storage");
        }
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("Token not found in local storage");
        }
        try {
            await deleteRecipe(token, companyId, recipeId);
            setRecipes((prevRecipes) => prevRecipes.filter(recipe => recipe._id !== recipeId));
        } catch (error) {
            console.error("Error deleting recipe:", error);
            throw error;
        }
    }

    return {
        recipes,
        isLoadingRecipes,
        fetchRecipes,
        createNewRecipe,
        updateExistingRecipe,
        deleteExistingRecipe
    };
}