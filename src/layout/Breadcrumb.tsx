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
      <div className="flex gap-0 border-2 border-l-0 border-[#DDDDDD] bg-white px-2 shadow-md">
        <nav aria-label="breadcrumb">
          <ol className="sm-font mt-1 flex flex-wrap text-gray-600">
            {items?.map((item, index) => (
              <li key={index} className="flex items-center">
                {item.path ? (
                  <Link to={item.path} className="flex items-center">
                    <span className="sm-font cursor-pointer text-[#22282C]">
                      {item.label}
                    </span>
                  </Link>
                ) : (
                  <span
                    className={`body sm-font hover:text-primary cursor-pointer ${
                      items.length - 1 === index && "text-primary"
                    }`}
                  >
                    {item.label}
                  </span>
                )}
                {index < items.length - 1 && (
                  <span className="mx-1 text-[#22282C]">/</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}
