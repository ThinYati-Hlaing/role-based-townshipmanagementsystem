import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { BrowserRouter as Router } from "react-router-dom";
import { persister, store } from "../redux/store";

export default function ConfigProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persister}>
        <Router>{children}</Router>
      </PersistGate>
    </Provider>
  );
}
