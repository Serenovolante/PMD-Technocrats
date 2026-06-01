import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { DeepDrawn } from "./pages/DeepDrawn";
import { SeepSeal } from "./pages/SeepSeal";
import { CableTray } from "./pages/CableTray";
import { Capabilities } from "./pages/Capabilities";
import { Clients } from "./pages/Clients";
import { Contact } from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "products/deep-drawn", Component: DeepDrawn },
      { path: "products/seepseal", Component: SeepSeal },
      { path: "products/cable-tray", Component: CableTray },
      { path: "capabilities", Component: Capabilities },
      { path: "clients", Component: Clients },
      { path: "contact", Component: Contact },
    ],
  },
]);
