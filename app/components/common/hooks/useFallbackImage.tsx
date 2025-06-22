import { useState } from "react"

export const useFallbackImage = () => {
    const [isLoaded, setIsLoaded] = useState(false)

    const onLoad = () => {
        setIsLoaded(true)
    }

    return {
        isLoaded, onLoad
    }
}