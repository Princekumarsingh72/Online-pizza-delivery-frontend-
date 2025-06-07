import { API } from "../config/axiosConfig";


export async function sellerProfile(params) {
    const requestUrl = `/api/seller/createrProfile`;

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