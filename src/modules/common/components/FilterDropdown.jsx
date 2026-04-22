import { Input, Avatar, Button, Checkbox } from "antd";
import { useState, useCallback, useEffect } from "react";
import { readFileUrl } from "../utils";
import { CompanyPlaceholderEmpty } from "../../../assets/avatars/logos";
import { SearchIcon } from "../../../assets/icons";
import { cn } from "../../../lib/utils";

const defaultSort = (optionA, optionB) =>
  (optionA.label || optionA.text)
    .toLowerCase()
    .localeCompare((optionB.label || optionB.text).toLowerCase());

const FilterDropdown = (props) => {
  const { filters: originalFilters = [] } = props;
  const [filters, setFilters] = useState(originalFilters.sort(defaultSort));

  useEffect(() => {
    if (originalFilters && originalFilters.length >= 0) {
      setFilters(originalFilters.sort(defaultSort));
    }
  }, [originalFilters]);

  const containerClassName = cn(
    "w-[390px] rounded-lg bg-white shadow-md",
    props.className,
  );

  return (
    <div className={containerClassName}>
      {/* Search header */}
      <div className="border-b border-gray-200 pt-2">
        <DropdownSearch
          {...props}
          setFilters={setFilters}
          originalFilters={originalFilters}
        />
        <FilterList {...props} filters={filters} />
        <FilterFooter {...props} />
      </div>
    </div>
  );
};

/* Main Filter list */
const FilterList = (props) => {
  const { selectedKeys, setSelectedKeys, filters = [] } = props;

  const handleSelect = useCallback(
    (value) => {
      const isChecked = selectedKeys.includes(value);
      const newSelectedKeys = isChecked
        ? selectedKeys.filter((key) => key !== value)
        : [...selectedKeys, value];
      setSelectedKeys(newSelectedKeys);
    },
    [selectedKeys, setSelectedKeys],
  );

  return (
    <div className="max-h-60 overflow-y-auto p-2">
      {filters?.map((filter) => {
        return (
          <FilterItem
            key={filter.value}
            filterOptions={{ ...filter }}
            isChecked={selectedKeys.includes(filter.value)}
            handleSelect={handleSelect}
          />
        );
      })}
    </div>
  );
};

const FilterIcon = ({ image, text, label }) => {
  if (!image) return null;
  const imageSrc = readFileUrl(image);
  return (
    <div className="mr-2 flex items-center">
      <img
        src={imageSrc}
        alt={text || label}
        className="h-6 w-6 rounded-full"
        loading="lazy"
      />
    </div>
  );
};

/* Dropdown list item */
const FilterItem = ({ filterOptions, isChecked, handleSelect }) => {
  const { text, value, image, label } = filterOptions;

  return (
    <div
      className="flex cursor-pointer items-center justify-between text-nowrap rounded-md p-1 hover:bg-gray-100"
      onClick={() => handleSelect(value)}
    >
      <div className="flex items-center">
        <FilterIcon image={image} text={text} label={label} />

        <span className="mr-2">{text ?? label}</span>
      </div>
      <div className="mr-2">
        <Checkbox checked={isChecked} />
      </div>
    </div>
  );
};

/* Search header */
const DropdownSearch = ({ setFilters, originalFilters, searchable = true }) => {
  if (!searchable) {
    return null;
  }

  const handleSearch = (e) => {
    const value = e.target.value;
    if (!value) {
      setFilters(originalFilters);
      return;
    }

    try {
      const regex = new RegExp(value, "i");
      const filteredFilters = originalFilters.filter((filter) => {
        return regex.test(filter.text || filter.label);
      });
      setFilters(filteredFilters);
    } catch (error) {
      // In case of invalid regex, fall back to simple includes matching
      const filteredFilters = originalFilters.filter((filter) => {
        return (filter.text || filter.label)
          .toLowerCase()
          .includes(value.toLowerCase());
      });
      setFilters(filteredFilters);
    }
  };

  return (
    <div className="border-b border-gray-200 p-2">
      <Input.Search placeholder="Хайх" onChange={handleSearch} />
    </div>
  );
};

/* Footer with actions */
const FilterFooter = (props) => {
  const { clearFilters, selectedKeys, confirm, close } = props;

  const isSelected = selectedKeys.length > 0;

  const resetBtnCn = isSelected ? "#1677FF" : "text-[#11111140]";

  const handleConfirm = () => {
    confirm();
    close();
  };

  return (
    <div className="flex items-center justify-between border-t border-gray-200 p-2">
      <Button
        size="small"
        type="link"
        onClick={clearFilters}
        className={resetBtnCn}
        disabled={!isSelected}
      >
        Цэвэрлэх
      </Button>
      <Button
        type="primary"
        size="small"
        onClick={handleConfirm}
        icon={<SearchIcon className="h-4 w-4" />}
      >
        Хайх
      </Button>
    </div>
  );
};

export default FilterDropdown;
