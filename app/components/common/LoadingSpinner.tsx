

export const LoadingSpinner = ({isLoading, color, className}:{isLoading:boolean, color?:'white', className?:string}) => {
    if (!isLoading) {
        return null;
    } 
    return <span className={`${className} block w-6 h-6 border-2 ${color==='white' && 'border-white'} border-red-400 border-solid border-t-transparent rounded-full animate-spin mx-auto `}>

    </span>
}