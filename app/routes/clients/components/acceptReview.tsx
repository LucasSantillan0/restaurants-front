import { useEffect, useState, type FC } from "react";
import { Button } from "~/components/common/Button";
import { socket } from "~/services/Socket";

interface AcceptReviewProps {
    orderId: string;
    companyId: string;
}

export const AcceptReview: FC<AcceptReviewProps> = ({ orderId, companyId }) => {
    const [reviewState, setReviewState] = useState<'accept' | 'wait' | 'none'>('none');
    const [counter, setCounter] = useState(0);
    const [intervalId, setIntervalId] = useState<NodeJS.Timeout | null>(null);
    useEffect(() => {

        const handleAcceptReview = () => {
            setReviewState('accept');
            setCounter(40);
            const countdown = setInterval(() => {
                setCounter((prev) => {
                    if (prev <= 1) {
                        clearInterval(countdown);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
            setIntervalId(countdown);
        }
        const handleWaitReview = () => {
            setReviewState('wait');
            setCounter(40);
            const countdown = setInterval(() => {
                setCounter((prev) => {
                    if (prev <= 1) {
                        clearInterval(countdown);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
            setIntervalId(countdown);
        }
        const handleCancelReview = () => {
            setReviewState('none');
            setCounter(0);
        }
        socket.on(`accept-review`, handleAcceptReview);
        socket.on(`wait-review`, handleWaitReview);
        socket.on(`cancel-review`, handleCancelReview);
        return () => {
            socket.off(`cancel-review`, handleCancelReview);
            socket.off(`accept-review`, handleAcceptReview);
            socket.off(`wait-review`, handleWaitReview);
        }
    }, [])

    useEffect(() => {
          if (counter <= 0 && reviewState !== 'none') {
              socket.emit('send-to-step-review', { orderId, companyId });
              setReviewState('none');
              if (intervalId) {
                  clearInterval(intervalId);
                 setIntervalId(null);
              }
         }
    }, [counter, reviewState, orderId, companyId, intervalId]);
    if (reviewState === 'none') {
        return null;
    }
    return (
        <div className="absolute top-0 left-0 w-full h-screen backdrop-blur-sm flex items-center justify-center z-30">
            {
                reviewState === 'accept' ? (
                    <div className="bg-white p-4 rounded-lg shadow-lg flex flex-col items-center gap-4 w-11/12">
                        <h2 className="text-xl font-bold">Tu compañero de mesa va a enviar el pedido</h2>
                        <span>
                            Si tu pedido es correcto, espera {counter} segundos para que se envíe automáticamente.
                        </span>
                        <Button onClick={() => {
                            socket.emit('need-more-time', { orderId, companyId });
                            setReviewState('none');
                            if (intervalId) {
                                clearInterval(intervalId);
                                setIntervalId(null);
                                setCounter(0);
                            }
                        }}>Necesito más tiempo</Button>

                    </div>
                ) : reviewState === 'wait' ? (
                    <div className="bg-white p-4 rounded-lg shadow-lg flex flex-col items-center gap-4 w-11/12">
                        <h2 className="text-xl font-bold">¡Gracias!</h2>
                        <p>Si tus compañeros de mesa no necesitan más, tu
                            pedido se enviará automáticamente en {counter} segundos.
                        </p>
                    </div>
                ) : null
            }
        </div>
    );
}