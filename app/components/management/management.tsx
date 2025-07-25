import { useEffect, useState } from "react";
import { getSales, type SaleResponse } from "~/services/Sales";
import { useFatherContext } from "../common/hooks/useFatherContext";

export default function Management() {
    const [isLoadingSales, setIsLoadingSales] = useState(false);
    const [sales, setSales] = useState<SaleResponse[]>([]);
    const { products } = useFatherContext().products;

    const fetchProducts = async () => {
        try {
            const companyId = localStorage.getItem("companyId");
            if (!companyId) {
                throw new Error("Company ID not found in local storage");
            }
            setIsLoadingSales(true);
            const response = await getSales(localStorage.getItem("token") || "", companyId, {
                startDate: "2025-07-01",
                endDate: "2025-07-30"
            });
            if (!response) {
                throw new Error("No products found for the company");
            }
            console.log("Products fetched successfully:", response);
            setIsLoadingSales(false);
            setSales(response);
        }
        catch (error) {
            console.error("Error fetching products:", error);
            setIsLoadingSales(false);

        }
    }
    useEffect(() => {
        fetchProducts();
    }, [])
    return (
        <div className="flex flex-col items-center justify-center h-full">
            <table className="w-full">
                <thead>
                    <tr>
                        <th className="border border-gray-300 p-2">Fecha</th>
                        <th className="border border-gray-300 p-2">Productos</th>
                        <th className="border border-gray-300 p-2">Total</th>
                    </tr>
                </thead>
                <tbody>

                {
                    sales.map((sale) => (
                        <tr key={sale._id} className="border border-gray-400 ">
                            <td className="border border-gray-300 p-2">
                                {new Date(sale.createdAt).toLocaleString("es-ES", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}
                            </td>
                            <td className="border border-gray-300 p-2">
                                <ul>

                                    {sale.products.map((item, index) => (
                                        <li key={index}>
                                            {products.find(product => product._id === item)?.name || "Producto no encontrado"}
                                        </li>
                                    ))}
                                </ul>
                            </td>
                            <td className="border border-gray-300 p-2">Total: ${sale.total.toFixed(2)}</td>

                        </tr>
                    ))
                }
                </tbody>

            </table>
        </div>
    );
}