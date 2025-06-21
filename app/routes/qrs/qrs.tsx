import { useOutletContext } from "react-router";
import type { UseQRsReturnType } from "~/components/common/socket/useQRs";
import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import QRCode, { QRCodeProps } from "react-qr-code";

function useFatherSocket() {
    return useOutletContext() as UseQRsReturnType
}

export default function QRs() {
    const [qrCodes, setQrCodes] = useState<QRCodeProps[]>([]);
    // const { qrs, setQrs } = useFatherSocket();

    useEffect(() => {
      setQrCodes([{
        value: "github.com",
      },
      {
        value: "facebook.com",
      }
    ])
    }, []);


    return (
        <div className="flex flex-col items-center justify-center h-full">
            <h1 className="text-2xl font-bold mb-4">QR Codes</h1>
            {
                qrCodes.map((qr: QRCodeProps) => {
                    return(
                        <div>
                            <h1>
                                Qr link: {qr.value}
                            </h1>
                            <QRCode
                            value={qr.value}
                            />
                        </div>
                    )
                })
            }
        </div>
    );
}