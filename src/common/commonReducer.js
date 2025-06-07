import { useReducer } from "react"

export function CommonReducer() {
    const [commonState, commonDispatch] = useReducer(reducer, initialState)
    return [commonState, commonDispatch]
};