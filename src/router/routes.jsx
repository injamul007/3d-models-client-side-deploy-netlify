import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home/Home";
import Login from "./../pages/Auth/Login";
import Register from "../pages/Auth/Registration";
import Profile from "./../pages/Profile/Profile";
import PrivateRoute from "./PrivateRoute";
import AddModel from "../pages/AddModal/AddModel";
import AllModels from "../pages/AllModels/AllModels";
import ModelDetails from "../pages/ModelDetails/ModelDetails";
import UpdateModel from "../pages/UpdateModel/UpdateModel";
import MyModels from "../pages/MyModels/MyModels";
import MyDownloads from "../pages/MyDownloads/MyDownloads";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
        loader: () =>
          fetch("https://3d-models-server-theta.vercel.app/latest-models"),
      },
      {
        path: "/all-models",
        hydrateFallbackElement: (
          <div className="flex items-center h-[50vh] justify-center mx-auto">
            <span className="loading loading-infinity loading-xl"></span>
          </div>
        ),
        element: <AllModels />,
        loader: () => fetch("https://3d-models-server-theta.vercel.app/models"),
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "/add-model",
        element: (
          <PrivateRoute>
            <AddModel />
          </PrivateRoute>
        ),
      },
      {
        path: "/model-details/:id",
        element: (
          <PrivateRoute>
            <ModelDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "/my-models",
        element: (
          <PrivateRoute>
            <MyModels />
          </PrivateRoute>
        ),
      },
      {
        path: "/my-downloads",
        element: (
          <PrivateRoute>
            <MyDownloads />
          </PrivateRoute>
        ),
      },
      {
        path: "/update-model/:id",
        element: (
          <PrivateRoute>
            <UpdateModel />
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(
            `https://3d-models-server-theta.vercel.app/models/${params.id}`
          ),
      },
      {
        path: "/auth/login",
        element: <Login />,
      },
      {
        path: "/auth/register",
        element: <Register />,
      },
    ],
  },
]);
