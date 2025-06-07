import { API } from "../config/axiosConfig";


export async function addToCart(params) {
    const requestUrl = `/api/product/add-cart`;
    try {
        const response = await API.post(requestUrl, JSON.stringify(params), {
            headers: {
                "Content-Type": "application/json"
            }
        })
        return response?.data
    } catch (error) {
        return error
    }
}
export async function removeCart(params) {
    const requestUrl = `/api/product/remove-cart`;
    try {
        const response = await API.post(requestUrl, JSON.stringify(params), {
            headers: {
                "Content-Type": "application/json"
            }
        })
        return response?.data
    } catch (error) {
        return error
    }
}