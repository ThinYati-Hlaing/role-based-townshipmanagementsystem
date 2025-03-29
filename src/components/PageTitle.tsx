import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AppName } from "../constants/web.config";

interface PageTitleProps {
  title: string;
}

const PageTitle: React.FC<PageTitleProps> = ({ title }) => {
  const location = useLocation();

  useEffect(() => {
    document.title = `${title} | ${AppName}`;
  }, [location, title]);

  return null; // This component doesn't render anything
};

export default PageTitle;
