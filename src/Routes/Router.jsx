import { createBrowserRouter} from "react-router-dom";
import MainLayout from "../Layoute/MainLayout";
import Home from "../Layoute/Pages/Home";
import Projects from "../Layoute/Pages/Projects";
import Contract from "../Layoute/Pages/Contract";
import AboutUs from "../Layoute/Pages/AboutUs";
import Experience from "../Layoute/Pages/Experience";

export const router=createBrowserRouter([
{
    path: "/",
    element: <MainLayout/>,
    children: [
      {
        path: "/",
        element:<Home/>,
      },
      {
        path: "/projects",
        element:<Projects/>,
      },
      {
        path: "/contact",
        element:<Contract/>,  
      },
      {
        path: "about",
        element:<AboutUs/>,
      },
      {
        path:"experience",
        element:<Experience/>,
      }
    ],
  },
])