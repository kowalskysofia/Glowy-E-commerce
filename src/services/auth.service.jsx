import axios from "axios"

const URL_BASE = "https://6ab2fc8c5b9b60f39d353034.mockapi.io"

export async function  login (credentials) {
    // credentials: {email, password}

    const response = await axios.post(`${URL_BASE}/login`, credentials,);
    
    return response.data;
}