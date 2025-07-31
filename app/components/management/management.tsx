import { useEffect, useState } from "react";
import { getSales, getSalesInsights, getSalesPdf, type SaleResponse } from "~/services/Sales";
import { useFatherContext } from "../common/hooks/useFatherContext";
import { Input } from "../common/Input";
import { Label } from "../common/Label";
import { formatCurrency } from "~/common/utils/currencyFormat";
import { Button } from "../common/Button";
import { LoadingSpinner } from "../common/LoadingSpinner";
import { i, span } from "motion/react-client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faStarAndCrescent, faStarHalfStroke, faSync } from "@fortawesome/free-solid-svg-icons";
import { getCompany, type Company } from "~/services/Company";
import { motion } from "motion/react";

const convertToDateTimeLocalString = (date: Date) => {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const day = date.getDate().toString().padStart(2, "0");
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");

    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export default function Management() {


    const [insights, setInsights] = useState(() => {
        try {
            const company = JSON.parse(localStorage.getItem("company") || "{}");
            return company?.lastInsight || '';
        }
        catch (error) {
            return '';
        }
    });
    const [isLoadingSales, setIsLoadingSales] = useState(false);
    const [isLoadingInsights, setIsLoadingInsights] = useState(false);
    const [isLoadingPdf, setIsLoadingPdf] = useState(false);
    const [sales, setSales] = useState<SaleResponse[]>([]);
    const { products } = useFatherContext().products;
    const [startDate, setStartDate] = useState<string>(convertToDateTimeLocalString(new Date(Date.now() - 86400000)));
    const [endDate, setEndDate] = useState<string>(convertToDateTimeLocalString(new Date()));
    const [company, setCompany] = useState<Company>(
        () => {
            try {
                const companyData = localStorage.getItem("company");
                return companyData ? JSON.parse(companyData) : {};
            } catch (error) {
                console.error("Error parsing company data from local storage:", error);
                return {};
            }
        }
    )

    useEffect(() => {
        fetchCompany()
        const initialStartDate = new Date(Date.now() - 86400000);
        const initialEndDate = new Date();
        setStartDate(convertToDateTimeLocalString(initialStartDate));
        setEndDate(convertToDateTimeLocalString(initialEndDate));

    }, []);

    const fetchCompany = async () => {
        try {
            const companyId = localStorage.getItem("companyId")
            if (!companyId) {
                throw new Error("Company ID not found in local storage");
            }
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("Token not found in local storage");
            }
            const response = await getCompany(token, companyId);
            if (!response) {
                throw new Error("No company data found");
            }
            setCompany(response);

        } catch (error) {
            console.error("Error fetching company:", error);
            throw error;
        }
    }

    const fetchSales = async () => {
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
    const getInsights = async () => {
        try {
            const companyId = localStorage.getItem("companyId");
            if (!companyId) {
                throw new Error("Company ID not found in local storage");
            }
            setInsights('')
            setIsLoadingInsights(true);
            const response = await getSalesInsights(localStorage.getItem("token") || "", companyId, {
                startDate: convertToDateTimeLocalString(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)),
                endDate: convertToDateTimeLocalString(new Date())
            });
            if (!response) {
                throw new Error("No products found for the company");
            }
            if (!response.body) {
                console.error("Response body is empty");
                return;
            }
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let done = false;
            setIsLoadingInsights(false);
            while (!done) {
                const { value, done: doneReading } = await reader.read();
                done = doneReading;
                if (value) setInsights((prev: string) => prev + decoder.decode(value));
            }

            fetchCompany();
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
            setIsLoadingPdf(true);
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
        finally {
            setIsLoadingPdf(false);
        }
    }
    useEffect(() => {
        fetchSales();
    }, [startDate, endDate]);
    return (
        <div className="flex flex-col items-center justify-start mt-24 h-full px-4 max-md:mt-4 box-border w-full pb-12 ">
            <div className="flex flex-row items-center gap-6 min-md:items-end">

                <div className="flex flex-row items-end justify-center w-full max-w-4xl gap-12  max-md:flex-col max-md:gap-2 max-md:items-center"> 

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
                <Button onClick={() => {
                    fetchSales();
                }}>
                    <FontAwesomeIcon className={`${isLoadingSales && 'animate-spin'}`} width={16} icon={faSync}/>
                </Button>

            </div>

            {isLoadingSales ? (
                <LoadingSpinner isLoading={true} className="mt-4"/>) :
                (<>
                    {sales.length === 0 && <span className="text-gray-500 mt-4">
                        No hay ventas registradas en este periodo.
                    </span>}
                    {
                        sales.length > 0 && (
                            <table className="w-full max-w-4xl mt-4 rounded-md max-md:text-xs">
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
                        )
                    }
                </>


                )
            }


            <div className="flex flex-row justify-between items-center mt-4 w-full max-w-4xl ">
                <div className=" text-lg font-semibold">
                    Total recaudado: ${formatCurrency(sales.reduce((acc, sale) => acc + sale.total, 0))}
                </div>
                <div>
                    <Button onClick={() => getPdf()}>{
                        isLoadingPdf ? (<LoadingSpinner className="mt-0" color="white" isLoading={true} />) :
                            'Guardar en PDF'} </Button>
                </div>
            </div>
            <section className="w-full max-w-4xl " >
                <hr className="m-0 border-0 border-t border-gray-300 mt-8"></hr>
                <div className="w-fit">
                    <Button className="mt-8" onClick={() => getInsights()}>Analizar ventas del último mes </Button>
                    <div className="mt-2 w-full h-2 bg-gray-400 rounded-2xl">
                        <motion.div
                            className="h-2 bg-green-700 rounded-2xl"
                            initial={{ width: 0 }}
                            animate={{
                                width: `${Math.max(0, Math.min(100, (company.tokens ?? 0) / 2000000 * 100))}%`
                            }}
                            transition={{ duration: 0.7 }}
                        ></motion.div>
                    </div>
                </div>

                {
                    insights && insights.length > 0 && <div className="w-full max-h-96 overflow-y-scroll mt-4 border border-gray-300 p-4 rounded-md">
                        <div className="flex pb-2 items-center gap-2">
                            <FontAwesomeIcon width={16} icon={faStar}></FontAwesomeIcon>
                            <span className="font-bold text-lg text-gray-900 block ">Último analisis realizado:</span>
                        </div>
                        <div>

                            {insights
                                .split('\n').map((line: string, idx: number) => {
                                    const parts = [];
                                    let lastIndex = 0;
                                    const regex = /\*(.*?)\*/g;
                                    let match;
                                    let key = 0;
                                    while ((match = regex.exec(line)) !== null) {
                                        if (match.index > lastIndex) {
                                            parts.push(line.slice(lastIndex, match.index));
                                        }
                                        parts.push(<strong key={key++}>{match[1]}</strong>);
                                        lastIndex = match.index + match[0].length;
                                    }
                                    if (lastIndex < line.length) {
                                        parts.push(line.slice(lastIndex));
                                    }
                                    return <>


                                        <div className="pt-1 px-6" key={idx}>{parts}</div>
                                    </>
                                })
                            }
                        </div>
                    </div>
                }
                <LoadingSpinner isLoading={isLoadingInsights} className="mt-6"></LoadingSpinner>

            </section>
        </div>
    );
}