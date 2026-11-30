import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { ModalRenderer } from "@/components/ModalRenderer";
import { router } from "@/router/index";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />

    <ModalRenderer />
  </StrictMode>,
);
