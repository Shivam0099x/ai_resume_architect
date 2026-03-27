import axios from "axios"


const api = axios.create({
    baseURL: "http://localhost:5000/api/auth",
    withCredentials: true,
    headers: {
    'Content-Type': 'application/json'
  }
})

export async function register({ userName, email, password }) {

    try {
        const response = await api.post('/signup', {
            userName, email, password
        })

        return response.data

    } catch (err) {

         console.error('register error:', err.response?.data);

    }

}

export async function login({ email, password }) {

    try {

        const response = await api.post("/login", {
            email, password
        })

        return response.data

    } catch (err) {
         console.error('Login error:', err.response?.data);
        
    }

}

export async function logout() {
    try {

        const response = await api.post("/logout")

        return response.data

    } catch (err) {
         console.error('Logout error:', err.response?.data);

    }
}

export async function getMe() {

    try {

        const response = await api.get("/get-me")

        return response.data

    } catch (err) {
       
         console.error('GetMe error:', err.response?.data);
       throw err;
    }

}



