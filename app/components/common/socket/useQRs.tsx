import { useEffect, useState } from "react";
import type { TableQR } from "./useOrdersSocket";
import { socket } from "~/services/Socket";

export const useQRs = () => {
    const [qrs, setQrs] = useState<TableQR[]>([]);

    useEffect(() => {
        const handleQrs = ({ companyQrs }: { companyQrs: TableQR[] }) => {
            console.log("QR codes received:", companyQrs);
            setQrs(companyQrs);
        }
        socket.on('qrs', handleQrs);
        return () => {
            socket.off('qrs', handleQrs);
        }
    }, [qrs, setQrs])

    return {
        qrs,
        setQrs
    }
}