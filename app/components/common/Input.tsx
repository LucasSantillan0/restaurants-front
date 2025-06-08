import type { FC, HTMLAttributes, HTMLProps, PropsWithChildren } from "react";

interface InputProps extends PropsWithChildren,
    HTMLProps<HTMLInputElement> { }

export const Input: FC<InputProps> = ({ children, ...props }) => {
    return (
        <input
            {...props}
            className={`outline-0 border border-gray-300 rounded-md p-2 focus:border-blue-500 focus:ring-blue-500 ${props.className || ""}`}
        >
            {children}
        </input>
    );
}