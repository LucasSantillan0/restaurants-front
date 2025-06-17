import { useState, type ButtonHTMLAttributes, type DetailedHTMLProps, type HTMLProps, type PropsWithChildren } from "react";

interface InputProps extends DetailedHTMLProps<ButtonHTMLAttributes<
    HTMLButtonElement>, HTMLButtonElement>, PropsWithChildren {
    isHighlighted?: boolean;
    onToggleSelect?: (isSelected: boolean) => void;
}

export const FilterButton = ({ children, ...props }: InputProps) => {
    const [isHighlighted, setIsHighlighted] = useState(false);
    const toggleSelected = () => {
        setIsHighlighted(!isHighlighted);
    };
    const fixedSelected = props.isHighlighted !== undefined ? props.isHighlighted : isHighlighted;
    return (

        <button
            {...props}
            onClick={(e) => {
                e.stopPropagation();
                props.onToggleSelect?.(props.isHighlighted !== undefined ?
                    props.isHighlighted : isHighlighted)
                props.isHighlighted !== undefined ? null : toggleSelected();
                props.onClick?.(e);
            }}
            className={`border border-gray-300 p-2 rounded-lg text-gray-600
        cursor-pointer hover:bg-gray-100 ${fixedSelected ? 'bg-gray-200 ' : ''}`}>
            {children}
        </button>
    );
};