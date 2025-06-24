import { useEffect, useState } from "react";
import { getTables, type CreateTableProps, type CreateTableResponse } from "~/services/Tables";
import { LoadingSpinner } from "../common/LoadingSpinner";
import { TableForm } from "./tableForm";
import { TableItem } from "./tableItem";
import type { useTables } from "../common/hooks/useTables";
import { useOutletContext } from "react-router";


function useFatherSocket() {
    return useOutletContext() as {
        tables: ReturnType<typeof useTables>
    }
}


export default function Tables() {
    const initialData = {
        name: "",
        description: "",
        code: "" as unknown as number,
        _id: ''
    }
    const {fetchTables,isLoadingTables,tables} = useFatherSocket().tables;
    const [data, setData] = useState(initialData);
   
    const setTableToModify = (table: CreateTableProps & { _id: string }) => {
        setData({
            ...table,
            _id: table._id,
        });
    }

    return (
        <main className="w-full">
            <LoadingSpinner isLoading={isLoadingTables} />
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