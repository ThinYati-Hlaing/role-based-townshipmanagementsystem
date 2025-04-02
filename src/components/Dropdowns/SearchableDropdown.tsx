import React, { useState } from "react";
import LocalIcon from "../../assets/index";

type Option = {
  value: string;
  label: string;
};

type DropdownProps = {
  options: Option[];
  onSelect: (option: Option) => void;
  placeholder?: string;
};

const SearchableDropdown: React.FC<DropdownProps> = ({
  options,
  onSelect,
  placeholder,
}) => {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [filteredOptions, setFilteredOptions] = useState<Option[]>(options);
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setSearch(query);
    setFilteredOptions(
      options.filter((option) =>
        option.label.toLowerCase().includes(query.toLowerCase()),
      ),
    );
  };

  const handleSelect = (option: Option) => {
    setSelectedOption(option);
    onSelect(option);
    setIsOpen(false);
    setSearch("");
  };

  return (
    <div className="relative w-[284px]">
      <div
        className="cursor-pointer rounded border bg-white p-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedOption ? selectedOption.label : placeholder}
      </div>

      {isOpen && (
        <div className="absolute mt-2 w-full rounded border bg-white shadow-lg">
          <ul className="max-h-40 p-2">
            <div className="relative w-full">
              <img
                src={LocalIcon.search}
                alt=""
                className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform"
              />
              <input
                type="text"
                value={search}
                onChange={handleSearchChange}
                placeholder="Search"
                className="w-full rounded border border-gray-300 p-1 pr-5 pl-10 focus:outline-none"
              />
            </div>
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <li
                  key={option.value}
                  className="cursor-pointer p-2 hover:bg-gray-200"
                  onClick={() => handleSelect(option)}
                >
                  {option.label}
                </li>
              ))
            ) : (
              <li className="p-2 text-gray-500">No results found</li>
            )}
          </ul>
        </div>
      )}
      <div>
        <img
          src={LocalIcon.smallDown}
          alt=""
          className="absolute top-1/2 right-3 -translate-y-1/2 transform"
        />
      </div>
    </div>
  );
};

export default SearchableDropdown;
