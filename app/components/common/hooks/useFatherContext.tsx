import { useOutletContext } from "react-router";
import type { useProducts } from "./useProducts";
import type { useRecipes } from "./useRecipe";
import type { useStock } from "./useStock";

export function useFatherContext() {
    return useOutletContext() as {
        products: ReturnType<typeof useProducts>,
        recipes: ReturnType<typeof useRecipes>,
        stock: ReturnType<typeof useStock>,

    }
}