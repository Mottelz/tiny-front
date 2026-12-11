const API_URL="http://localhost:3000"

async function request(path, options) {
    const res = await fetch(API_URL + path, options)

    if(res.status === 204) return null;
    const data = await res.json();

    if(!res.ok) {
        const message = Array.isArray(data.message) ? data.message.join(", ") : data.message;
        throw new Error(message);
    }

    return data;
}

function authHeader() {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {}
}

function sendJson(method, body) {
    return {
        method,
        headers: {
            "Content-Type": "application/json",
            ...authHeader()
        },
        body: JSON.stringify(body)
    }
}

export function getPosts() {
    return request("/post")
}

export function getPost(id) {
    return request(`/post/${id}`)
}

export function createPost(post) {
    return request("/post", sendJson("POST", post));
}

export function getUsers() {
    return request("/user")
}

export function deletePost(id) {
    return request(`/post/${id}`, { method: "DELETE", headers: authHeader() });
}

export function login(email, password) {
    return request("/auth/login", sendJson("POST", { email, password }));
}

export function getProfile(token) {
    return request("/auth/profile", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}