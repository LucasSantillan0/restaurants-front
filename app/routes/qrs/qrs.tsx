import { useOutletContext } from "react-router";
import type { UseQRsReturnType } from "~/components/common/socket/useQRs";

function useFatherSocket() {
    return useOutletContext() as UseQRsReturnType
}

export default function QRs() {

    const { qrs, setQrs } = useFatherSocket();

    return (
        <div className="flex flex-col items-center justify-center h-full">
            <h1 className="text-2xl font-bold mb-4">QR Codes</h1>
            <p className="text-gray-600">This section is under development.</p>
        </div>
    );
}