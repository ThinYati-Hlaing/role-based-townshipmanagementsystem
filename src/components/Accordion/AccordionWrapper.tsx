import { ChevronDown, ChevronUp } from "lucide-react";
import { useRef, useState } from "react";

const AccordionWrapper = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => {
  const [active, setActive] = useState<boolean>(false);
  const contentEl = useRef<HTMLDivElement>(null);

  return (
    <div className="rounded-md border border-[#888888] px-0 py-1 dark:border-strokedark dark:shadow-none">
      <button
        className={`flex w-full items-center justify-between gap-1 ${
          active && "border-natural-4"
        } py-0 sm:gap-3 xl:gap-6`}
        onClick={() => setActive((prev) => !prev)}
        type="button"
      >
        <div>
          <h4
            className={` text-left text-sm px-2 font-medium  ${
              active ? "text-black" : ""
            }`}
          >
            {title}
          </h4>
        </div>
        <div
          className={`mb-1.5 flex h-8.5 w-full max-w-8.5 items-center justify-center rounded-md transition-all duration-300 ${
            active ? `bg-softprimary` : `bg-[#cccccc]`
          } dark:bg-meta-4`}
        >
          <div
            className={`transform transition-transform duration-300 cursor-pointer ${
              active ? "rotate-180" : "rotate-0"
            }`}
          >
            <ChevronDown />
          </div>
        </div>
      </button>

      <div
        ref={contentEl}
        className={` mt-3  transition-all duration-200 ease-in-out ${
          active ? "block" : "hidden"
        }`}
      >
        {children}
      </div>
    </div>
  );
};

export default AccordionWrapper;
