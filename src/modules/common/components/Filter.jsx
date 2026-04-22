import { Button, Skeleton, Checkbox } from "antd";
import { FilterFilled } from "@ant-design/icons";
import { useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";

import { useFilterOptions } from "../hooks";
import { useGenerateParams } from "../hooks/useGenerateParams";
import { useMaskCloser } from "../../dashboard/Components/SupplierDashboard";

export default function FilterButton(props) {
  const [open, setOpen] = useState(false);
  const commonQueryParams = useGenerateParams();
  const _ref = useRef(null);

  const ids = commonQueryParams?.[props.filterKey];

  return (
    <div className="relative">
      <Button
        ref={_ref}
        icon={
          <FilterFilled
            className={ids?.length > 0 ? "text-secondary-blue" : ""}
          />
        }
        iconPosition="end"
        onClick={() => {
          setOpen(!open);
        }}
      >
        {props.buttonText}
      </Button>
      {open && <Filter {...props} _ref={_ref} setFilterOpen={setOpen} />}
    </div>
  );
}

const Filter = ({ setFilterOpen, secondRef, filterKey, ...props }) => {
  const defaultValues = useGenerateParams()[filterKey] || [];
  const [filterValues, setFilterValues] = useState(
    Array.isArray(defaultValues) ? defaultValues : [defaultValues],
  );

  const { data, loading, queryName } = useFilterOptions(props.queryString, {
    ...props,
    onCompleted: (data = {}) => {
      setOptions(props.mapper(data[queryName]));
    },
  });

  const initialOptions = props.mapper(data[queryName]);
  const [options, setOptions] = useState(initialOptions || []);

  const ref = useRef(null);
  useMaskCloser(ref, setFilterOpen, secondRef);

  if (loading) {
    return <Skeleton className="absolute" />;
  }

  return (
    <div
      ref={ref}
      className="absolute -left-2 top-8 z-50 min-w-[120px] bg-white py-2 shadow-lg"
    >
      <FilterSearch
        options={initialOptions}
        setOptions={setOptions}
        {...props}
      />

      <FilterOptions
        options={options}
        setFilterValues={setFilterValues}
        filterValues={filterValues}
      />
      <FilterToolbars
        filterKey={filterKey}
        filterValues={filterValues}
        setFilterValues={setFilterValues}
        setFilterOpen={setFilterOpen}
      />
    </div>
  );
};

const FilterOptions = ({ options, filterValues, setFilterValues }) => {
  return (
    <div className="mt-2 flex w-full flex-col border-t">
      <ul className="m-0 list-none px-1 py-1">
        {options?.map((option) => {
          return (
            <li
              key={option.value}
              className="max-h-[120px] overflow-scroll px-3 py-1"
            >
              <Checkbox
                checked={filterValues.includes(option.value)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setFilterValues((prev = []) => [...prev, option.value]);
                  } else {
                    setFilterValues((prev = []) =>
                      prev.filter((value) => value !== option.value),
                    );
                  }
                }}
              >
                <span>{option.label}</span>
              </Checkbox>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const createMatchFunction = (value) => {
  const sanitizedValue = value
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\s+/g, "\\s+");

  const pattern = new RegExp(sanitizedValue, "i");

  return (text) => pattern.test(text);
};

const generateFilterOptions = (options, value) => {
  const match = createMatchFunction(value);
  return options.filter((option) =>
    option.searchKeys.some((key) => match(option[key] || option.label)),
  );
};

function FilterSearch({ options, setOptions }) {
  const handleSearch = (value) => {
    setOptions(generateFilterOptions(options, value));
  };

  return (
    <div className="px-2">
      <span className="flex items-center rounded-md border border-secondary-gray px-3 py-2 focus-within:border-secondary-blue">
        <span className="flex items-center text-secondary-gray">
          <svg
            viewBox="64 64 896 896"
            focusable="false"
            data-icon="search"
            width="1em"
            height="1em"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M909.6 854.5L649.9 594.8C690.2 542.7 712 479 712 412c0-80.2-31.3-155.4-87.9-212.1-56.6-56.7-132-87.9-212.1-87.9s-155.5 31.3-212.1 87.9C143.2 256.5 112 331.8 112 412c0 80.1 31.3 155.5 87.9 212.1C256.5 680.8 331.8 712 412 712c67 0 130.6-21.8 182.7-62l259.7 259.6a8.2 8.2 0 0011.6 0l43.6-43.5a8.2 8.2 0 000-11.6zM570.4 570.4C528 612.7 471.8 636 412 636s-116-23.3-158.4-65.6C211.3 528 188 471.8 188 412s23.3-116.1 65.6-158.4C296 211.3 352.2 188 412 188s116.1 23.2 158.4 65.6S636 352.2 636 412s-23.3 116.1-65.6 158.4z"></path>
          </svg>
        </span>
        <input
          placeholder="Хайх"
          className=" outline-none"
          onChange={(e) => handleSearch(e.target.value)}
        />
      </span>
    </div>
  );
}

function FilterToolbars({
  filterKey,
  filterValues,
  setFilterValues,
  setFilterOpen,
}) {
  const setSearchParams = useSearchParams()[1];

  const handleOnFilter = () => {
    const newSearchParams = new URLSearchParams();
    filterValues.forEach((id) => {
      newSearchParams.append(filterKey, id);
    });
    setSearchParams(newSearchParams);
    setFilterOpen((prev) => !prev);
  };

  return (
    <div className="flex w-full justify-between border-t">
      <Button
        className="hover:bg-inherit hover:text-secondary-blue"
        type="text"
        onClick={() => setFilterValues([])}
      >
        Цэвэрлэх
      </Button>
      <Button type="link" onClick={handleOnFilter}>
        Шүүх
      </Button>
    </div>
  );
}
