import { useOutletContext } from "react-router";
import type { UseQRsReturnType } from "~/components/common/socket/useQRs";
import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import QRCode, { type QRCodeProps } from "react-qr-code";

function useFatherSocket() {
    return useOutletContext() as UseQRsReturnType
}

export default function QRs() {
    const { qrs, setQrs } = useFatherSocket();



    return (
        <div className="flex flex-col items-center justify-center h-full">
            <h1 className="text-2xl font-bold mb-4">QR Codes</h1>
            {
                qrs.map((qr) => {
                    return(
                        <div>
                            <h1>
                                Qr link: {qr.tableId}
                            </h1>
                            <QRCode
                            value={qr.tableId}
                            />
                        </div>
                    )
                })
            }
        </div>
    );
}