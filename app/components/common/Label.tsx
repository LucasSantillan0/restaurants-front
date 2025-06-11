import type { FC, HTMLProps, PropsWithChildren } from "react";

export interface LabelProps extends HTMLProps<HTMLLabelElement>, PropsWithChildren {
    
}

export const Label: FC<LabelProps> = ({ children, ...props }) => {
    return (
        <label
            {...props}
            className={`text-gray-700 flex flex-col gap-1 font-semibold ${props.className || ""}`}
        >
            {children}
        </label>
    );
}