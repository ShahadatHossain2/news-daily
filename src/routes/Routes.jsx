import { createBrowserRouter } from "react-router";
import Home from "../components/home/Home";
import HomeLayout from "../layouts/HomeLayout";
import CategoryNews from "../components/categoryNews/CategoryNews";
import { Suspense } from "react";
import Login from "../components/login/Login";
import loginLayout from "../layouts/loginLayout";
import Register from "../components/register/Register";
import PrivateRoute from "./PrivateRoute";
import NewsDetails from "../components/newsDetails/NewsDetails";
import NewsLayout from "../layouts/NewsLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/category/:id",
        loader: ({ params }) =>
          fetch(
            `https://openapi.programming-hero.com/api/news/category/${params.id}`
          ),
        element: (
          <Suspense fallback={<span>Loading...</span>}>
            <CategoryNews></CategoryNews>
          </Suspense>
        ),
      },
      // {
      //   path: "newsDetails/:newsId",
      //   loader: ({ params }) =>
      //     fetch(
      //       ` https://openapi.programming-hero.com/api/news/${params.newsId}`
      //     ),
      //   element: (
      //     <PrivateRoute>
      //       <NewsDetails></NewsDetails>
      //     </PrivateRoute>
      //   ),
      // },
    ],
  },
  {
    path: "login",
    Component: loginLayout,
    children: [
      {
        index: true,
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
  {
    path: "newsDetails",
    Component: NewsLayout,
    children: [
      {
        path: ":newsId",
        loader: ({ params }) =>
          fetch(
            ` https://openapi.programming-hero.com/api/news/${params.newsId}`
          ),
        element: (
          <PrivateRoute>
            <NewsDetails></NewsDetails>
          </PrivateRoute>
        ),
      },
    ],
  },
]);
