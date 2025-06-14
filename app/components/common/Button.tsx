import type { ButtonHTMLAttributes, DetailedHTMLProps, HTMLProps, PropsWithChildren } from "react";

interface InputProps extends DetailedHTMLProps<ButtonHTMLAttributes<
    HTMLButtonElement>, HTMLButtonElement>, PropsWithChildren {
    variant?: "primary" | "secondary";
}

export const Button = ({ children, variant, ...props }: InputProps) => {
    const fixedVariant = variant || "primary";
    return (
        <button
            {...props}
            className={`${props.className || ""}  px-4 py-2 bg-red-400 
                ${fixedVariant === 'secondary' ? 'bg-white' : ''}
             font-bold 
             ${fixedVariant === 'secondary' ? 'text-red-500' : 'text-white '}
             hover:text-white
             ${fixedVariant === 'secondary' ? 'border border-red-500' : ''}
            rounded-md hover:bg-red-600 focus:outline-none 
            focus:ring-2 focus:ring-red-500 hover:cursor-pointer `}
        >
            {children}
        </button>
    );
};