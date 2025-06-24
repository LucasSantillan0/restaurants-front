import { useState, useEffect } from "react";
import { getTables, type CreateTableResponse } from "~/services/Tables";

export const useTables = () => {
    const [tables, setTables] = useState<CreateTableResponse[]>([])
    const [isLoadingTables, setIsLoadingTables] = useState(true);

    const fetchTables = async () => {
        try {
            setIsLoadingTables(true);
            const response = await getTables('', localStorage.getItem("companyId") || '');
            setTables(response);
            console.log('Tables fetched successfully:', response);
        } catch (error) {
            console.error('Error fetching tables:', error);
        }
        finally {
            setIsLoadingTables(false);
        }
    }
    useEffect(() => {
        fetchTables();
    }, [])

    return {
        tables,
        fetchTables,
        isLoadingTables
    }

}