import type { FC } from "react";

export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {

}

export const Switch: FC<SwitchProps> = ({ className, ...props }) => {
    return (
        <label className={`inline-flex relative items-center cursor-pointer ${className || ""}`}>
            <input
                type="checkbox"
                className="sr-only peer"
                {...props}
            />
            <div className="w-11 h-6 bg-gray-200 rounded-full peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 dark:peer-focus:ring-red-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:bg-gray-700 peer-checked:bg-red-600"></div>
        </label>
    );
}