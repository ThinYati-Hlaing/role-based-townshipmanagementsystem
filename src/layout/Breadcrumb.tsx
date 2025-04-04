import { Link } from "react-router-dom";

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  className?: string;
  items?: BreadcrumbItem[];
}

export default function Breadcrumb({ className, items }: BreadcrumbProps) {
  return (
    <div className={className}>
      <div className="flex justify-between border-l-0 border-2 border-[#DDDDDD] gap-0 bg-white  px-2 py-1 shadow-md">
        <nav aria-label="breadcrumb">
          <ol className="text-gray-600  sm-font mt-1  flex flex-wrap ">
            {items?.map((item, index) => (
              <li key={index} className="flex items-center">
                {item.path ? (
                  <Link to={item.path} className="flex items-center">
                    <span className="text-[#22282C] sm-font cursor-pointer ">
                      {item.label}
                    </span>
                  </Link>
                ) : (
                  <span
                    className={`body sm-font cursor-pointer hover:text-primary ${
                      items.length - 1 === index && "text-primary"
                    }`}
                  >
                    {item.label}
                  </span>
                )}
                {index < items.length - 1 && (
                  <span className="text-[#22282C] mx-1">/</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}
