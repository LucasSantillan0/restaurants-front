import type { FC, HTMLAttributes, HTMLProps, InputHTMLAttributes, PropsWithChildren } from "react";

interface InputProps extends PropsWithChildren,
    InputHTMLAttributes<HTMLInputElement> { }

export const Input: FC<InputProps> = ({ children, ...props }) => {
    return (
        <input
            {...props}
            className={`outline-0 border border-gray-300 rounded-md p-2 focus:border-red-500 focus:ring-red-500 ${props.className || ""}`}
        >
            {children}
        </input>
    );
}