import { useState, useRef, useEffect } from "react";

interface Option {
  label: string;
  value: number;
  user_role?: {
    id: number;
    name: string;
  };
}

interface CustomDropdownProps {
  options: Option[];
  selected: Option | null;
  onSelect: (option: Option) => void;
  onRemove: () => void;
  placeholder?: string;
}

export default function OneSelect({
  options,
  selected,
  onSelect,
  onRemove,
  placeholder,
}: CustomDropdownProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        className={`flex cursor-pointer items-center rounded-md border border-[var(--color-green-400)] px-3 py-2 focus:outline-none`}
        onClick={() => setOpen(!open)}
      >
        {selected ? (
          <div className="flex w-full items-center justify-between">
            <span className="text-black">{selected.label}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
              }}
              className="cursor-pointer text-gray-400"
            >
              ✕
            </button>
          </div>
        ) : (
          <div className="flex w-full items-center justify-between">
            <span className="text-gray-400">{placeholder} </span>
            <svg
              className="h-4 w-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        )}
      </div>

      {open && (
        <div className="custom-scrollbar absolute z-10 mt-1 max-h-50 w-full overflow-y-auto rounded border border-[var(--color-green-500)] bg-white">
          {options.length > 0 ? (
            options.map((option) => (
              <div
                key={option.value}
                className="cursor-pointer px-4 py-2 hover:bg-[var(--color-yellow-100)]"
                onClick={() => {
                  onSelect(option);
                  setOpen(false);
                }}
              >
                {option.label}
                {option.user_role && (
                  <span className="ml-2 text-gray-500">
                    ({option.user_role.name})
                  </span>
                )}
              </div>
            ))
          ) : (
            <div className="px-4 py-2 text-gray-400">No options available</div>
          )}
        </div>
      )}
    </div>
  );
}
