import { API } from "../config/axiosConfig";


export async function getAllPizza() {
    const requestUrl = `/api/pizza/getAll`;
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
export async function getPizzaByCategory(param) {
    const requestUrl = `/api/pizza/categories/?isVegetarian=${param}`;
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


export const createrPizza = async (data) => {
    const requestUrl = `/api/pizza/uploads`;
    try {
        const response = await API.post(requestUrl, data, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })
        return response?.data;
    } catch (error) {
        return error;
    }
}

export async function getPizzaBySeller() {
    const requestUrl = `/api/pizza/get-by-seller`;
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

export async function deletePizzaHandler(id) {
    const requestUrl = `/api/pizza/delete/${id}`;
    try {
        const response = await API.delete(requestUrl, {
            headers: {
                "Content-Type": "application/json"
            }
        })
        return response?.data;
    } catch (error) {
        return error
    }
}