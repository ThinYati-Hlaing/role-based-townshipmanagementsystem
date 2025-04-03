import React, { use, useEffect, useState } from "react";
import LocalIcon from "../../assets/index";

type Option = {
  id: number;
  name: string;
  township: string;
  state: {
    id: number;
    state: string;
  };
};

type DropdownProps = {
  options: Option[];
  onSelect: (option: Option) => void;
  placeholder: string;
  searchKeyword: string;
  setSearchKeyword: (keyword: string) => void;
};

const SearchableDropdown: React.FC<DropdownProps> = ({
  options,
  onSelect,
  placeholder,
  searchKeyword = "",
  setSearchKeyword,
}) => {
  console.log(options, "options");
  // const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const [selectedOption, setSelectedOption] = useState<Option | null>(null);

  const handleSelect = (option: Option) => {
    setSelectedOption(option);
    onSelect(option);
    setIsOpen(false);
    if (setSearchKeyword) setSearchKeyword("");
  };

  const filteredOptions = (options ?? []).filter((option) => {
    let name = option?.name || option?.township;
    console.log(option?.township, option, "tonnnn");
    return name?.toLowerCase()?.includes(searchKeyword?.toLowerCase());
  });
  console.log(filteredOptions, "filteredOptions");

  return (
    <div className="relative w-[284px]">
      <div
        className="cursor-pointer rounded-lg border border-[color:var(--color-green-300)] bg-white p-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedOption
          ? selectedOption.name || selectedOption.township
          : placeholder}
      </div>

      {isOpen && (
        <div className="custom-scrollbar absolute z-10 mt-2 w-full overflow-y-auto rounded border bg-white shadow-lg">
          <ul className="max-h-40 p-2">
            <div className="relative w-full">
              <img
                src={LocalIcon.search}
                alt=""
                className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform"
              />
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="Search"
                className="w-full rounded border border-gray-300 p-1 pr-5 pl-10 focus:outline-none"
              />
            </div>
            {filteredOptions?.length > 0 ? (
              filteredOptions?.map((option) => (
                <li
                  key={option.id}
                  className="cursor-pointer p-2 hover:bg-gray-200"
                  onClick={() => handleSelect(option)}
                >
                  {option.name || `${option.state.state},${option.township}`}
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
