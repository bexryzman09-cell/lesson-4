import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";

export const authRoutes = [

    {
        id: 1,
        path: "/login",
        component: <Login />
    },
    {
        id: 2,
        path: "/register",
        component: <Register />
    }
]

export const publicRoute = [
    {
        id: 1,
        path: "/home",
        component: <h1>Hello Home Page</h1>
    }
]
