import React, { useEffect, useRef, useState } from "react";
import LocalIcon from "../../assets/index";

interface CustomDropdownProps {
  options: string[];
  selectedValues: string[];
  setSelectedValues: React.Dispatch<React.SetStateAction<string[]>>;
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setAddressModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

const MultipleSelect: React.FC<CustomDropdownProps> = ({
  options,
  selectedValues,
  setSelectedValues,
  isModalOpen,
  setIsModalOpen,
  setAddressModalVisible,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState("");
  const [filteredOptions, setFilteredOptions] = useState<string[]>(options);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setSearch(query);
    setFilteredOptions(
      options.filter((option) =>
        option.toLowerCase().includes(query.toLowerCase()),
      ),
    );
  };

  const handleSelect = (option: string) => {
    setSelectedValues((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option],
    );
  };

  const handleRemove = (option: string) => {
    setSelectedValues((prev) => prev.filter((item) => item !== option));
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsModalOpen(false);
      }
    };

    if (isModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isModalOpen]);

  return (
    <div className="w-full" ref={dropdownRef}>
      {/* Selected Items Display */}
      <div
        className="relative flex cursor-pointer flex-row items-center rounded-lg border border-green-400 px-3 py-2"
        onClick={() => {
          setIsModalOpen(true);
          setAddressModalVisible(false);
        }}
      >
        <div className="flex w-full flex-wrap items-center gap-1">
          {selectedValues.length > 0 ? (
            selectedValues.map((item) => (
              <span
                key={item}
                className="body-3 flex items-center gap-1 rounded-full bg-[color:var(--color-green-50)] px-2 py-1"
              >
                {item}

                <img
                  className="h-4 w-4 cursor-pointer"
                  src={LocalIcon.close}
                  alt=""
                  onClick={() => handleRemove(item)}
                />
              </span>
            ))
          ) : (
            <span className="text-gray-500">Employee</span>
          )}
        </div>
        <img className="absolute right-2" src={LocalIcon.smallDown} alt="" />
      </div>

      {isModalOpen && (
        <div className="custom-scrollbar absolute top-14 right-[2%] mt-2 ml-4 max-h-screen w-[30%] overflow-y-auto rounded-lg bg-[color:var(--color-yellow-50)] p-4 shadow-lg">
          <div className="subtitle-3 mb-4">Employee</div>
          <div className="relative flex flex-row items-center rounded border border-[color:var(--color-yellow-600)]">
            <img
              className="absolute left-2 h-6 w-6"
              src={LocalIcon.yellowSearch}
              alt=""
            />
            <input
              type="text"
              placeholder="Search"
              className="ml-8 w-full p-2 focus:outline-none"
              value={search}
              onChange={handleSearchChange}
            />
          </div>
          <div>
            {filteredOptions.map((option) => (
              <label
                key={option}
                className="flex cursor-pointer items-center border-b border-gray-200 p-2 hover:bg-green-100"
              >
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={selectedValues.includes(option)}
                  onChange={() => handleSelect(option)}
                />
                {option}
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MultipleSelect;
