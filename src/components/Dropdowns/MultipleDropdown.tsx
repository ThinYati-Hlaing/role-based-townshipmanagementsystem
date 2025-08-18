import { useState, useRef, useEffect } from "react";
interface Option {
  label: string;
  value: any;
}
interface MultipleDropdown {
  options: Option[];
  selected: Option[];
  onSelect: (option: Option) => void;
  onRemove: (option: Option) => void;
  placeholder?: string;
}
export default function MultiSelectDropdown({
  options,
  selected,
  onSelect,
  onRemove,
  placeholder,
}: MultipleDropdown) {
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

  const isSelected = (option: Option) =>
    selected.some((item) => item.value === option.value);

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        className="flex cursor-pointer items-center rounded-md border border-[var(--color-green-500)] px-3 py-2"
        onClick={() => setOpen(!open)}
      >
        {selected?.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {selected?.map((item) => (
              <span
                key={item.value}
                className="flex items-center gap-1 rounded bg-[var(--color-yellow-100)] px-2 py-1 text-sm"
              >
                {item.label}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(item);
                  }}
                  className="cursor-pointer text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        ) : (
          <span className="text-gray-400">{placeholder}</span>
        )}
        <svg
          className="ml-auto h-4 w-4 text-gray-400"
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

      {open && (
        <div className="custom-scrollbar absolute z-10 mt-1 max-h-50 w-full overflow-y-auto rounded border border-[var(--color-green-500)] bg-white shadow">
          {options.length > 0 ? (
            options.map((option) => (
              <div
                key={option.value}
                className="flex cursor-pointer items-center gap-2 border-b-1 border-gray-200 px-4 py-2 hover:bg-[var(--color-yellow-100)]"
                onClick={() => {
                  isSelected(option) ? onRemove(option) : onSelect(option);
                }}
              >
                <input type="checkbox" checked={isSelected(option)} readOnly />
                <span>{option.label}</span>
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
