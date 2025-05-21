import { createBrowserRouter, Outlet } from "react-router";

const router = createBrowserRouter([
    {
        path: "/",
        element: <div>MainLayout</div>,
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
                        element: <div>Signup</div>
                    },
                    {
                        path: "login",
                        element: <div>Login</div>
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