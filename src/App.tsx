import { Toaster } from "react-hot-toast";
import AppLayout from "./router";

export default function App() {
  return (
    <>
      <AppLayout />
      <Toaster
        position="top-right"
        toastOptions={{
        }}
      />
    </>
  );
}
