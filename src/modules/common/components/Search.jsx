import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Input } from "antd";

const Search = ({
  placeholder,
  loading,
  searchComponent,
  searchKey = "search",
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get(searchKey));

  let searchValues = {
    scope: searchParams.get("scope"),
  };
  if (searchComponent === "company") {
    searchValues = {
      filter: searchParams.get("filter") || "confirmed",
    };
  }

  return (
    <div className="">
      <Input.Search
        allowClear
        enterButton
        value={search}
        loading={loading}
        onChange={(e) => setSearch(e.target.value)}
        onSearch={(value) =>
          setSearchParams({
            ...searchValues,
            [searchKey]: value,
          })
        }
        placeholder={placeholder || "Хайх утгаа оруулна уу"}
      />
    </div>
  );
};

export default Search;
