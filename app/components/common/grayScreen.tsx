import type { HTMLProps, PropsWithChildren } from "react";
import { Button } from "./Button";

export interface GrayScreenProps extends PropsWithChildren, HTMLProps<HTMLDivElement> {
    isVisible?: boolean;
    onClose?: () => void;
}

export const GrayScreen = ({ children, isVisible, onClose, ...props }: GrayScreenProps) => {
    if (!isVisible) {
        return null;
    }
    return (
        <div
            {...props}
            className={` h-full w-full fixed left-0 top-0  backdrop-blur-xs ${props.className || ""}`}
        >

                <Button variant="secondary" className="absolute right-6 top-24 z-50 opacity-100" onClick={onClose}>Cerrar</Button>
                {children}
        </div>
    );
};