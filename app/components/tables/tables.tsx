import { useEffect, useState } from "react";
import { getTables, type CreateTableProps, type CreateTableResponse } from "~/services/Tables";
import { LoadingSpinner } from "../common/LoadingSpinner";
import { TableForm } from "./tableForm";
import { TableItem } from "./tableItem";
import type { useTables } from "../common/hooks/useTables";
import { useOutletContext } from "react-router";
import { GrayScreen } from "../common/grayScreen";
import { Button } from "../common/Button";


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
    const { fetchTables, isLoadingTables, tables } = useFatherSocket().tables;
    const [data, setData] = useState(initialData);
    const [isFormVisible, setIsFormVisible] = useState(false);

    const setTableToModify = (table: CreateTableProps & { _id: string }) => {
        setData({
            ...table,
            _id: table._id,
        });
        setIsFormVisible(true);
    }

    return (
        <main className="w-full">
            <LoadingSpinner isLoading={isLoadingTables} />
            <div className=" flex flex-col w-full items-start justify-center  p-4 gap-4 mt-4 max-md:px-4">
                <Button variant="primary" className="w-full max-w-md mb-6 mx-auto" onClick={() => { setIsFormVisible(true); setData(initialData) }}>
                    Crear nueva mesa
                </Button>
                {
                    tables.length > 0 &&

                    tables.map((table) => (
                        <TableItem fetchTables={() => { fetchTables() }} key={table._id}{...table} modifyTable={setTableToModify}></TableItem>
                    ))

                }

                <GrayScreen isVisible={isFormVisible} onClose={() => { setIsFormVisible(false) }} >

                    <TableForm aferSubmit={() => { fetchTables(); setIsFormVisible(false) }} data={data} setData={setData} cleanForm={() => { setData(initialData); setIsFormVisible(false) }} />
                </GrayScreen>
            </div>
        </main>
    );
}