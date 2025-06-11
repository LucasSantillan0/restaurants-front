

export const LoadingSpinner = ({isLoading}:{isLoading:boolean}) => {
    if (!isLoading) {
        return null;
    } 
    return <span className="inline-block w-6 h-6 border-2 border-red-400 border-solid border-t-transparent rounded-full animate-spin ">

    </span>
}