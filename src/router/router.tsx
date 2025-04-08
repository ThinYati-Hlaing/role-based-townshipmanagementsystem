import { Navigate, Route, Routes } from "react-router-dom";
import { routeConfigLists } from "./route-config";

const RouteList = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      {routeConfigLists.map(({ path, element }, index) => {
        const routeElement = element;

        // // Apply protection based on access type
        // if (access_type === ROUTE_ACCESS.PRIVATE) {
        //   routeElement = <LoginUserProvider>{element}</LoginUserProvider>;
        // } else if (access_type === ROUTE_ACCESS.AUTH) {
        //   routeElement = <AuthProvider>{element}</AuthProvider>;
        // }

        return <Route key={index} path={path} element={routeElement} />;
      })}
    </Routes>
  );
};

export default RouteList;
