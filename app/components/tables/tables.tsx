import { useEffect, useState } from "react";
import { getTables, type CreateTableProps, type CreateTableResponse } from "~/services/Tables";
import { LoadingSpinner } from "../common/LoadingSpinner";
import { TableForm } from "./tableForm";
import { TableItem } from "./tableItem";

export default function Tables() {
    const [tables, setTables] = useState<CreateTableResponse[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const initialData = {
        name: "",
        description: "",
        code: "" as unknown as number,
        _id: ''
    }
    const [data, setData] = useState(initialData);
    const fetchTables = async () => {
        try {
            setIsLoading(true);
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("Token not found in local storage");
            }
            const response = await getTables(token, localStorage.getItem("companyId") || "");
            if (!response) {
                throw new Error("No tables found for the company");
            }
            console.log("Tables fetched successfully:", response);
            setIsLoading(false);
            setTables(response as any);
        }
        catch (error) {
            console.error("Error fetching tables:", error);
            setIsLoading(false);
        }
    }
    const setTableToModify = (table: CreateTableProps & { _id: string }) => {
        setData({
            ...table,
            _id: table._id,
        });
    }
    useEffect(() => {
        fetchTables();
    }, [])
    return (
        <main className="w-full">
            <LoadingSpinner isLoading={isLoading} />
            <div className=" flex flex-col w-full items-start justify-center  p-4 gap-4 mt-4 max-md:px-4">

                {
                    tables.length > 0 &&
                    tables.map((table) => (
                        <TableItem fetchTables={()=> {fetchTables()}} key={table._id}{...table} modifyTable={setTableToModify}></TableItem>
                    ))
                }
                <TableForm aferSubmit={fetchTables} data={data} setData={setData} cleanForm={() => { setData(initialData) }} />
            </div>
        </main>
    );
}