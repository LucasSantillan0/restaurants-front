import type { ButtonHTMLAttributes, DetailedHTMLProps, HTMLProps, PropsWithChildren } from "react";

interface InputProps extends DetailedHTMLProps<ButtonHTMLAttributes<
    HTMLButtonElement>, HTMLButtonElement>, PropsWithChildren { }

export const Button = ({ children, ...props }: InputProps) => {
    return (
        <button
            {...props}
            className={`px-4 py-2 bg-blue-500 text-white 
            rounded-md hover:bg-blue-600 focus:outline-none 
            focus:ring-2 focus:ring-blue-500 ${props.className || ""}`}
        >
            {children}
        </button>
    );
};