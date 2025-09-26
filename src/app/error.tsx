'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'


export default function Error(

    { error, reset, }: {error: Error & { digest?: string }
        reset: () => void
    }) {
    useEffect(() => {
        document.title = "Error"
        console.error(error)
    }, [error])

    return (
        <div className='flex justify-center items-center h-screen'>
            <h2>Something went wrong!</h2>
            <button onClick={() => reset()}>
                Try again
            </button>
        </div>
    )
}