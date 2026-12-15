import { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { MotionConfig } from "framer-motion";

import Layout from "./components/layout/Layout";
import Home from "./pages/Home";

// Inner pages are split into their own chunks.
const About = lazy(() => import("./pages/About"));
const Software = lazy(() => import("./pages/Software"));
const SoftwareProduct = lazy(() => import("./pages/SoftwareProduct"));
const ItProducts = lazy(() => import("./pages/ItProducts"));
const ItCategory = lazy(() => import("./pages/ItCategory"));
const ItServices = lazy(() => import("./pages/ItServices"));
const Industries = lazy(() => import("./pages/Industries"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "software", element: <Software /> },
      { path: "software/:slug", element: <SoftwareProduct /> },
      { path: "it-products", element: <ItProducts /> },
      { path: "it-products/:slug", element: <ItCategory /> },
      { path: "it-services", element: <ItServices /> },
      { path: "industries", element: <Industries /> },
      { path: "contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return (
    // Honour the visitor's reduced-motion preference for all animations.
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  );
}
