// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import ConfigProvider from "./providers/ConfigProvider.tsx";
// import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <ConfigProvider>
    <App />
    {/* <Toaster
      containerStyle={{
        position: "absolute",
        top: "37%",
        left: "0%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        width: "100vw",
      }}
    /> */}
  </ConfigProvider>,
  // </StrictMode>
);
