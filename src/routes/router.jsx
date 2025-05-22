import { createBrowserRouter, Outlet } from "react-router";
import Register from "../pages/Register";
import MainLayout from "../layouts/MainLayout";
import Login from "../pages/Login";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <div>Home</div>
            },
            {
                path: "groups",
                element: <div>AllGroups</div>
            },
            {
                path: "group/:id",
                element: <div>GroupDetails</div>
            },
            {
                path: "createGroup",
                element: <div>CreateGroup</div>
            },
            {
                path: "myGroups",
                element: <div>MyGroups</div>
            },
            {
                path: "updateGroup/:id",
                element: <div>UpdateGroup</div>
            },
            {
                path: "auth",
                element: <Outlet />,
                children: [
                    {
                        path: "signup",
                        element: <Register />
                    },
                    {
                        path: "login",
                        element: <Login />
                    }
                ]
            },
            {
                path: "*",
                element: <div>NotFound</div>
            }
        ]
    }
])

export default router;