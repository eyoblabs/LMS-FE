import { useEffect, useState } from "react"

/**
 * Returns a debounced copy of `value` that only updates once `delay` ms
 * have elapsed since the last change. Useful for driving expensive work
 * (fuzzy search, autocomplete) from fast-changing input.
 */
export const useDebounce = <T>(value: T, delay = 250): T => {
    const [debouncedValue, setDebouncedValue] = useState<T>(value)

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setDebouncedValue(value)
        }, delay)

        return () => window.clearTimeout(timer)
    }, [value, delay])

    return debouncedValue
}
