import { API } from "../config/axiosConfig";


export async function createOrder(data) {
    const requestUrl = `/api/order/create`;
    try {
        const response = await API.post(requestUrl, JSON.stringify(data), {
            headers: {
                "Content-Type": "application/json"
            }
        })
        return response?.data
    } catch (error) {
        return error
    }
}
export async function getOrders() {
    const requestUrl = `/api/order/seller/getOrder`;
    try {
        const response = await API.get(requestUrl, {
            headers: {
                "Content-Type": "application/json"
            }
        })
        return response?.data
    } catch (error) {
        return error
    }
}