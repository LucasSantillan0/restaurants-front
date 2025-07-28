import { useEffect, useState } from "react";
import { getSales, getSalesPdf, type SaleResponse } from "~/services/Sales";
import { useFatherContext } from "../common/hooks/useFatherContext";
import { Input } from "../common/Input";
import { Label } from "../common/Label";
import { formatCurrency } from "~/common/utils/currencyFormat";
import { Button } from "../common/Button";

const convertToDateTimeLocalString = (date:Date) => {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export default function Management() {
    const [isLoadingSales, setIsLoadingSales] = useState(false);
    const [sales, setSales] = useState<SaleResponse[]>([]);
    const { products } = useFatherContext().products;
    const [startDate, setStartDate] = useState<string>(convertToDateTimeLocalString(new Date(Date.now() - 86400000)));
    const [endDate, setEndDate] = useState<string>(convertToDateTimeLocalString(new Date()));

    useEffect(() => {
        const initialStartDate = new Date(Date.now() - 86400000);
        const initialEndDate = new Date();
        setStartDate(convertToDateTimeLocalString(initialStartDate));
        setEndDate(convertToDateTimeLocalString(initialEndDate));
        
    }, []);
    const fetchProducts = async () => {
        try {
            const companyId = localStorage.getItem("companyId");
            if (!companyId) {
                throw new Error("Company ID not found in local storage");
            }
            setIsLoadingSales(true);
            const response = await getSales(localStorage.getItem("token") || "", companyId, {
                startDate,
                endDate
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
    const getPdf = async () => {
        try {
            const companyId = localStorage.getItem("companyId");
            if (!companyId) {
                throw new Error("Company ID not found in local storage");
            }
            setIsLoadingSales(true);
            const response = await getSalesPdf(localStorage.getItem("token") || "", companyId, {
                startDate,
                endDate
            });
            if (!response) {
                throw new Error("No products found for the company");
            }
           
            const link = document.createElement("a");
            link.href = URL.createObjectURL(response);
            link.download = `Ventas: ${new Date(startDate).toLocaleDateString()} - ${new Date(endDate).toLocaleDateString()}.pdf`; 
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);

        }
        catch (error) {
            console.error("Error fetching products:", error);
            setIsLoadingSales(false);

        }
    }
    useEffect(() => {
        fetchProducts();
    }, [startDate, endDate]);
    return (
        <div className="flex flex-col items-center justify-center h-full px-4">
            <div className="flex flex-row items-center justify-center w-full max-w-4xl gap-12 mt-4 max-md:flex-col max-md:gap-2 ">
                <Label>
                    <span className="text-gray-700">Fecha de inicio:</span>
                    <Input type="datetime-local" value={startDate} onChange={async e => {
                        setStartDate(e.target.value);
                    }}></Input>

                </Label>
                <Label>
                    <span className="text-gray-700">Fecha de fin:</span>
                    <Input type="datetime-local" value={endDate} onChange={async e => {
                        setEndDate(e.target.value);
                    }}></Input>

                </Label>
            </div>
            <table className="w-full max-w-4xl mt-4 rounded-md">
                <thead>
                    <tr>
                        <th className="border border-gray-300 p-2">Fecha</th>
                        <th className="border border-gray-300 p-2">Productos</th>
                        <th className="border border-gray-300 p-2">Metodo de pago</th>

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
                                                 {products.find(p => p._id === item.id)?.name || 'Producto no encontrado'} x {item.quantity}
                                            </li>
                                        ))}
                                    </ul>
                                </td>
                                <td className="border border-gray-300 p-2"> {sale.method}</td>
                                <td className="border border-gray-300 p-2">${formatCurrency(sale.total)}</td>

                            </tr>
                        ))
                    }
                </tbody>
                

            </table>

            <div className="flex flex-row justify-between items-center mt-4 w-full max-w-4xl">
                <div className=" text-lg font-semibold">
                    Total recaudado: ${formatCurrency(sales.reduce((acc, sale) => acc + sale.total, 0))}
                </div>
                <div>
                    <Button onClick={() => getPdf()}>Guardar en PDF </Button>
                </div>
            </div>
        </div>
    );
}