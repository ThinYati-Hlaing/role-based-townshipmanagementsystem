import React, { useEffect, useRef, useState } from "react";
import LocalIcon from "../../assets/index";
import useTranslation from "@/hooks/useTranslation";

interface Option {
  id: number;
  name: string;
  phone?: string;
  [key: string]: any;
}

interface CustomDropdownProps {
  options: Option[];
  selectedCustomer?: any;
  setSelectedCustomer?: any;
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setAddressModalVisible?: React.Dispatch<React.SetStateAction<boolean>>;
  setDateModalVisible?: React.Dispatch<React.SetStateAction<boolean>>;
}

const SingleSelect: React.FC<CustomDropdownProps> = ({
  options,
  selectedCustomer,
  setSelectedCustomer,
  isModalOpen,
  setIsModalOpen,
  setAddressModalVisible,
  setDateModalVisible,
}) => {
  const { t } = useTranslation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState("");
  const [filteredOptions, setFilteredOptions] = useState<Option[]>(options);

  useEffect(() => {
    setFilteredOptions(
      options?.filter((option: any) =>
        option?.name?.toLowerCase().includes(search.toLowerCase()),
      ),
    );
  }, [options, search]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setSearch(query);
    setFilteredOptions(
      options?.filter((option) =>
        option?.name?.toLowerCase().includes(query.toLowerCase()),
      ),
    );
  };

  useEffect(() => {
    if (isModalOpen) {
      setSearch("");
    }
  }, [isModalOpen]);

  const handleSelect = (id: number | undefined) => {
    setSelectedCustomer(id);
    setIsModalOpen(false);
  };

  console.log("id", selectedCustomer);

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

  const selectedOption = options?.find((opt) => opt.id === selectedCustomer);
  console.log("selectedCustomer", selectedCustomer);
  console.log(selectedOption, "selectedOption");

  return (
    <div className="w-full" ref={dropdownRef}>
      <div
        className="relative flex cursor-pointer flex-row items-center rounded-lg border border-green-400 px-3 py-2"
        onClick={() => {
          setIsModalOpen(true);
          setDateModalVisible && setDateModalVisible(false);
          setAddressModalVisible && setAddressModalVisible(false);
        }}
      >
        <div>
          {selectedOption ? (
            <span className="body-3 flex items-center gap-1 rounded-full bg-[color:var(--color-green-50)] px-2 py-1">
              {selectedOption.name}
              <img
                className="h-4 w-4 cursor-pointer"
                src={LocalIcon.close}
                alt=""
                onClick={() => {
                  setSelectedCustomer(null);
                  setIsModalOpen(false);
                }}
              />
            </span>
          ) : (
            <span className="text-gray-500">{t("Select Customer")}</span>
          )}
        </div>
        <img className="absolute right-2" src={LocalIcon.smallDown} alt="" />
      </div>

      {isModalOpen && (
        <div className="custom-scrollbar absolute top-20 mt-2 ml-4 max-h-screen overflow-y-auto rounded-lg bg-[color:var(--color-yellow-50)] p-4 shadow-lg sm:right-[1%] md:right-[2%] md:w-[30%] lg:right-[3%] lg:w-[30%]">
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
              className="ml-8 w-full p-1 focus:outline-none"
              value={search}
              onChange={handleSearchChange}
            />
          </div>
          <div>
            {filteredOptions?.map((option) => (
              <label
                key={option.id}
                className="flex cursor-pointer items-start gap-2 border-b border-gray-200 p-2 hover:bg-green-100"
              >
                <input
                  type="radio"
                  name="employee"
                  className="mt-1"
                  checked={selectedCustomer === option.id}
                  onChange={() => handleSelect(option.id)}
                />
                <div className="flex flex-col">
                  <span className="font-medium">{option.name}</span>
                  {option.phone && (
                    <span className="text-sm text-gray-500">
                      {option.phone}
                    </span>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleSelect;
