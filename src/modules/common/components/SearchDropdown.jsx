import { Button, Space, Input } from "antd";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SearchIcon } from "../../../assets/icons";

const SearchDropdown = ({
  setSelectedKeys,
  confirm,
  close,
  placeholder = "Хайх",
  searchKey,
}) => {
  const [searchParams] = useSearchParams();
  const defaultSearchValue = searchParams.get(searchKey) ?? "";
  const [searchValue, setSearchValue] = useState(defaultSearchValue);

  const handleSearch = () => {
    setSelectedKeys([searchValue]);

    confirm();
    close();
  };

  return (
    <div className="w-[290px] p-2">
      <Input
        placeholder={placeholder}
        value={searchValue}
        defaultValue={defaultSearchValue}
        onPressEnter={() => handleSearch()}
        onChange={(e) => {
          setSearchValue(e.target.value);
        }}
        style={{ marginBottom: 8, display: "block" }}
      />
      <Space className="flex justify-between">
        <Button size="small" onClick={() => setSearchValue("")}>
          Цэвэрлэх
        </Button>
        <Button
          type="primary"
          onClick={handleSearch}
          icon={<SearchIcon className="h-4 w-4" />}
          size="small"
          style={{ width: 90 }}
        >
          Хайх
        </Button>
      </Space>
    </div>
  );
};

export default SearchDropdown;
