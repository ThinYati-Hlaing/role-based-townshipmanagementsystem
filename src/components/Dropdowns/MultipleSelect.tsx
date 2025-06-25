import React, { useEffect, useRef, useState } from "react";
import LocalIcon from "../../assets/index";
import useTranslation from "@/hooks/useTranslation";

interface CustomDropdownProps {
  options: any;
  selectedValues: number[];
  setSelectedValues: React.Dispatch<React.SetStateAction<number[]>>;
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setAddressModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
  setDateModalVisible?: React.Dispatch<React.SetStateAction<boolean>>;
}

const MultipleSelect: React.FC<CustomDropdownProps> = ({
  options,
  selectedValues,
  setSelectedValues,
  isModalOpen,
  setIsModalOpen,
  setAddressModalVisible,
  setDateModalVisible,
}) => {
  const { t } = useTranslation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState("");
  const [filteredOptions, setFilteredOptions] = useState<any[]>(options);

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
      options?.filter((option: any) =>
        option?.name?.toLowerCase().includes(query.toLowerCase()),
      ),
    );
  };

  const handleSelect = (id: number) => {
    setSelectedValues((prev: number[]) =>
      prev?.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleRemove = (id: number) => {
    setSelectedValues((prev: number[]) => prev.filter((item) => item !== id));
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
      setSearch("");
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
          setDateModalVisible && setDateModalVisible(false);
          setAddressModalVisible(false);
        }}
      >
        <div className="flex w-full flex-wrap items-center gap-1">
          {selectedValues?.length > 0 ? (
            selectedValues?.map((id) => {
              const user = options?.find((opt: any) => opt.id === id);

              return (
                <span
                  key={id}
                  className="body-3 flex items-center gap-1 rounded-full bg-[color:var(--color-green-50)] px-2 py-1"
                >
                  {user?.name}
                  <img
                    className="h-4 w-4 cursor-pointer"
                    src={LocalIcon.close}
                    alt=""
                    onClick={() => handleRemove(id)}
                  />
                </span>
              );
            })
          ) : (
            <span className="text-gray-500">{t("employee")}</span>
          )}
        </div>
        <img className="absolute right-2" src={LocalIcon.smallDown} alt="" />
      </div>

      {isModalOpen && (
        <div className="custom-scrollbar absolute top-20 mt-2 ml-4 max-h-screen overflow-y-auto rounded-lg bg-[color:var(--color-yellow-50)] p-4 shadow-lg md:right-[2%] md:w-[30%] lg:right-[2%] lg:w-[30%]">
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
              <>
                {" "}
                <div
                  className="flex cursor-pointer flex-row items-center border-b border-gray-200 p-2"
                  onClick={() => handleSelect(option?.id)}
                >
                  <input
                    type="checkbox"
                    className="mr-2 cursor-pointer"
                    checked={selectedValues?.includes(option?.id)}
                    onChange={() => handleSelect(option?.id)}
                  />

                  <div className="flex flex-col">
                    <span className="font-medium">{option?.name}</span>
                    {option?.phone && (
                      <span className="text-sm text-gray-500">
                        {option?.phone}
                      </span>
                    )}
                  </div>
                </div>
              </>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MultipleSelect;
