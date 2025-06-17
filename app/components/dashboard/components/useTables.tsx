import { useState, useEffect } from "react";
import { getTables, type CreateTableResponse } from "~/services/Tables";

export const useTables = () => {
    const [tables, setTables] = useState<CreateTableResponse[]>([])


    const fetchTables = async () => {
        try {
            const response = await getTables('', localStorage.getItem("companyId") || '');
            setTables(response);
            console.log('Tables fetched successfully:', response);
        } catch (error) {
            console.error('Error fetching tables:', error);
        }
    }
    useEffect(() => {
        fetchTables();
    }, [])

    return {
        tables,
        fetchTables
    }

}