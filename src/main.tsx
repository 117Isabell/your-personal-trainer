import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ContactPlaceholderPage } from "./pages/ContactPlaceholderPage";
import { HomePage } from "./pages/HomePage";
import { SiteShell } from "./shell/SiteShell";
import "./styles/global.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <SiteShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contact" element={<ContactPlaceholderPage />} />
        </Routes>
      </SiteShell>
    </BrowserRouter>
  </StrictMode>,
);
