import { useState, type FC } from "react"
import { type CreateStockProps, type CreateStockResponse } from "~/services/Stock"
import { GrayScreen } from "../common/grayScreen"
import { Input } from "../common/Input";
import { Button } from "../common/Button";
import { useStock } from "../common/hooks/useStock";

export interface StockFormsProps {
    stock: CreateStockResponse | null
    isVisible: boolean;
    closeForm: () => void;
    fetchStock: () => Promise<void>;
    updateIngredientStock: (stockId: string, quantity: number) => Promise<any>

}

export const StockForm: FC<StockFormsProps> = ({
    stock, closeForm, fetchStock, updateIngredientStock
}) => {
    const [quantity, setQuantity] = useState<number>(0);
    const handleClose = () => {
        setQuantity(0);
        closeForm();
    }

    if (!stock) return null

    return <GrayScreen onClose={handleClose} isVisible={stock !== null}>
        <div className="w-full px-4 flex items-center h-screen  justify-center">
            <form className="bg-white p-6 rounded-lg border border-gray-300   w-full flex flex-col min-md:max-w-96" onSubmit={async e => {
                e.preventDefault();
                try {

                    await updateIngredientStock(stock._id, quantity);
                    setQuantity(0);
                    closeForm();
                }
                catch (error) {
                    alert("Error al actualizar el stock del ingrediente");
                    console.error("Error updating stock:", error);
                }

            }}  >
                <Input value={quantity} type="number" onChange={(e) => { setQuantity((parseInt(e.target.value) < 0) ? 0 : parseInt(e.target.value)) }}></Input>
                <div className="flex flex-col">
                    <Button className="my-4 font-medium disabled:opacity-60" disabled={quantity <= 0 || Number.isNaN(quantity)} >
                        Agregar <strong>{Number.isNaN(quantity) ? 0 : quantity}{stock.productMeasure}</strong> de  <strong>{stock.productName}</strong></Button>

                    <Button variant="secondary" onClick={handleClose}>Cerrar</Button>
                </div>
            </form>

        </div>
    </GrayScreen>
}