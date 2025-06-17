import { useEffect } from "react";
import type { SocketOrder } from "~/components/common/socket/useOrdersSocket";
import { socket } from "~/services/Socket";

export const useIdle = (companyId: string, roomId: string, order: SocketOrder) => {
    useEffect(() => {
        if (!companyId || !roomId) {
            console.log("Company ID or Room ID is not provided");
            return
        }
        const onChangeVisibility = () => {
            if (document.visibilityState === 'hidden') {
                console.log("Client is idle, emitting idle event");
                socket.emit('client-idle', {
                    companyId,
                    orderId: roomId,
                    order
                });
            } else {
                socket.emit('client-active', {
                    companyId,
                    orderId: roomId,
                    order
                });
                console.log("Client is active, emitting active event");
            }
        };
        document.addEventListener('visibilitychange', onChangeVisibility);
        return () => document.removeEventListener('visibilitychange', onChangeVisibility);
    }, [companyId, roomId, order]);

}