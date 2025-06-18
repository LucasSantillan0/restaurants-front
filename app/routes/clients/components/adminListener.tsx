import { useEffect, useState } from "react";
import { socket } from "~/services/Socket";

export const AdminListener = () => {

    const [isBlocking, setIsBlocking] = useState(false);

    useEffect(() => {
        const handleAdminConnection = () => {
            setIsBlocking(false);
        };
        const handleAdminDisconnection = () => {
            setIsBlocking(true);
        };
        socket.on('admin-connected', handleAdminConnection);
        socket.on('no-admin', handleAdminDisconnection);

        return () => {
            socket.off('admin-connected', handleAdminConnection);
            socket.off('no-admin', handleAdminDisconnection);
        };
    }, []);

    if (!isBlocking) return null;

    return <div className="fixed top-0 left-0 w-full h-screen backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-white p-4 rounded-lg shadow-lg flex flex-col items-center gap-4 w-11/12">
            <span className="font-bold text-xl text-gray-800">El restaurante debe abrir el panel de administración</span>
            <span className="text-gray-600">Para que puedas realizar tu pedido, pide al restaurante que mantenga
                abierto el panel de administración.</span>
        </div>
    </div>

}