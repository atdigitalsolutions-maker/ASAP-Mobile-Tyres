import LocationMicrosite from "../pages/LocationMicrosite";
import type { RouteObject } from "react-router-dom";
import { lazy } from "react";

const NotFound = lazy(() => import("@/pages/NotFound"));
const Home = lazy(() => import("@/pages/home/page"));
const ArticlesPage = lazy(() => import("@/pages/articles/page"));
const ArticlePage = lazy(() => import("@/pages/article/page"));
const LocationsPage = lazy(() => import("@/pages/locations/page"));
const ContactPage = lazy(() => import("@/pages/contact/page"));
const AreasPage = lazy(() => import("@/pages/areas/page"));
const AreaPage = lazy(() => import("@/pages/area/page"));

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  { path: "/:slug", element: <LocationMicrosite /> },
  {
    path: "/articles",
    element: <ArticlesPage />,
  },
  {
    path: "/articles/:slug",
    element: <ArticlePage />,
  },
  {
    path: "/locations",
    element: <LocationsPage />,
  },
  {
    path: "/contact",
    element: <ContactPage />,
  },
  {
    path: "/areas",
    element: <AreasPage />,
  },
  {
    path: "/areas/:slug",
    element: <AreaPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;