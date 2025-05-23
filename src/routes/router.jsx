import { createBrowserRouter, Outlet } from "react-router";
import Register from "../pages/Register";
import MainLayout from "../layouts/MainLayout";
import Login from "../pages/Login";
import CreateGroup from '../pages/CreateGroup.jsx'
import Home from '../pages/Home.jsx'
import ErrorLayout from '../layouts/ErrorLayout.jsx'
import AllGroups from '../pages/AllGroups.jsx'
import GroupDetails from '../pages/GroupDetails.jsx'
import MyGroups from '../pages/MyGroups.jsx'
import PrivateRoute from './PrivateRoute.jsx'
import UpdateGroup from '../pages/UpdateGroup.jsx'

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "groups",
                element: <AllGroups />
            },
            {
                path: "group/:id",
                element: (
                    <PrivateRoute>
                        <GroupDetails />
                    </PrivateRoute>
                )
            },
            {
                path: "createGroup",
                element: <CreateGroup />
            },
            {
                path: "myGroups",
                element: (
                    <PrivateRoute>
                        <MyGroups />
                    </PrivateRoute>
                )
            },
            {
                path: "updateGroup/:id",
                element: (
                    <PrivateRoute>
                        <UpdateGroup />
                    </PrivateRoute>
                )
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
                element: <ErrorLayout />
            }
        ]
    }
])

export default router;