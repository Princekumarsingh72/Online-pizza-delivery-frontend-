import { API } from "../config/axiosConfig";


export async function RegisterUser(params) {
    const requestUrl = `/api/user/create`;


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
export async function LoginUser(params) {
    const requestUrl = `/api/user/login`;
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

export async function checkIn() {
    const requestUrl = `/api/user/checkIn`;
    try {
        const response = await API.get(requestUrl, {
            headers: {
                "Content-Type": "application/json"
            }
        });
        return response?.data
    } catch (error) {
        return error
    }
}

export async function logOut() {
    const requestUrl = '/api/user/logout';
    try {
        const response = await API.post(requestUrl, {}, {
            headers: {
                "Content-type": "application/json"
            }
        });
        return response?.data
    } catch (error) {
        return error
    }
}