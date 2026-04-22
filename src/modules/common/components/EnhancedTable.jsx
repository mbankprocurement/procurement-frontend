import { SearchOutlined } from "@ant-design/icons";
import { Avatar, Table as AntTable, ConfigProvider } from "antd";
import dayjs from "dayjs";
import { debounce } from "lodash";
import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import SearchDropdown from "./SearchDropdown";
import { Empty } from "antd";

export const EnhancedTable = ({
  data = [],
  loading = false,
  columns = [],
  pagination = false,
  rowKey = "_id",
  onRowClick = null,
  totalItems = 0,
  sortConfig = {
    urlParam: true,
    defaultSortField: null,
    defaultSortDirection: null,
  },
  filterConfig = {
    urlParam: true,
    defaultFilters: {},
  },
  debounceTime = 300,
  size = "small",
  className = "",
  renderPagination = null,
  emptyText = "Хоосон байна",
  scroll,
  ...props
}) => {
  const [searchParams, setSearchParams] = useSearchParams();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSetSearchParams = useCallback(
    debounce((params) => {
      setSearchParams(params, {
        replace: true,
      });
    }, debounceTime),
    [setSearchParams, debounceTime],
  );

  // Process column configuration to add sorting capabilities
  const processedColumns = useMemo(() => {
    return columns.map((column) => {
      const { key, sorter, dataIndex } = column;

      if (!key && !sorter) return column;

      return {
        ...column,
        sorter: sorter !== false,
        sortOrder: getSortOrder(
          (Array.isArray(dataIndex) ? dataIndex.join(".") : dataIndex) || key,
          searchParams,
        ),
      };
    });
  }, [columns, searchParams]);

  // Configure pagination
  const paginationConfig =
    pagination === false
      ? false
      : {
          current: parseInt(searchParams.get("page"), 10) || 1,
          pageSize: parseInt(searchParams.get("perPage"), 10) || 20,
          total: totalItems,
          ...pagination,
        };

  // Handle filter changes
  const handleFilters = (filters) => {
    if (!filterConfig.urlParam) return;

    const newParams = new URLSearchParams(searchParams);

    Object.entries(filters).forEach(([key, values]) => {
      newParams.delete(key);

      if (values && values.length > 0) {
        values.forEach((value) => {
          // Only add non-empty values
          if (value && value.trim() !== "") {
            newParams.append(key, value);
          }
        });
      }
    });
    debouncedSetSearchParams(newParams.toString());
  };

  // Handle sort changes
  const handleSort = (sorter) => {
    if (!sortConfig.urlParam) return;

    const { columnKey, field, order } = sorter;
    const sortField = field || columnKey;
    const newParams = new URLSearchParams(searchParams);

    newParams.delete("sortField");
    newParams.delete("sortDirection");

    if (sortField && order) {
      newParams.set("sortField", sortField);
      newParams.set("sortDirection", order);
    }

    debouncedSetSearchParams(newParams);
  };

  // Handle all table changes
  const handleTableChange = (_, filters, sorter, { action }) => {
    switch (action) {
      case "filter":
        handleFilters(filters);
        break;
      case "sort":
        handleSort(sorter);
        break;
      default:
        break;
    }
  };

  // Configure row click handler if provided
  const rowProps = onRowClick
    ? {
        onRow: (record) => ({
          onClick: () => onRowClick(record),
          className: "cursor-pointer",
        }),
      }
    : {};

  return (
    <ConfigProvider renderEmpty={renderEmpty}>
      <AntTable
        {...props}
        columns={processedColumns}
        dataSource={data}
        loading={loading}
        pagination={paginationConfig}
        onChange={handleTableChange}
        rowKey={rowKey}
        size={size}
        className={`rounded-t-lg border border-b-0 border-[#f0f0f0] ${className}`}
        locale={{ emptyText: <Empty description={emptyText} /> }}
        scroll={scroll}
        {...rowProps}
      />

      {renderPagination && pagination === false && (
        <div className="flex justify-end">{renderPagination(totalItems)}</div>
      )}
    </ConfigProvider>
  );
};

function getSortOrder(fieldKey, params) {
  if (params.get("sortField") !== fieldKey) return false;
  return params.get("sortDirection");
}

/**
 * Utility function for table data formatting
 */
export const TableFormatters = {
  // Format date according to specified format
  date: (value, format = "YYYY-MM-DD HH:mm") => {
    return value ? dayjs(value).format(format) : "-";
  },

  // Custom avatar renderer with placeholder support
  avatar: (url, name, placeholderIcon) => {
    return (
      <Avatar src={url} className="h-6 w-6 border-none" icon={placeholderIcon}>
        {!url && !placeholderIcon ? name?.charAt(0)?.toUpperCase() : null}
      </Avatar>
    );
  },

  // Format number with custom format
  number: (value, options = {}) => {
    if (value === undefined || value === null) return "-";
    return new Intl.NumberFormat(options.locale || "en-US", options).format(
      value,
    );
  },
};

// Custom hook to create memoized columns with index
export const useTableColumns = (columnDefs, options = {}) => {
  return useMemo(() => {
    const {
      showIndex = false,
      searchParams = new URLSearchParams(),
      indexOptions = {},
    } = options;

    const columns = [...columnDefs];

    // Add index column if requested
    if (showIndex) {
      const { title = "№", width = "40px" } = indexOptions;

      columns.unshift({
        title: <div className="text-center">{title}</div>,
        width,
        render: (_, __, index) => {
          const page = parseInt(searchParams.get("page"), 10) || 1;
          const perPage = parseInt(searchParams.get("perPage"), 10) || 20;
          const number = (page - 1) * perPage + index + 1;
          return <div className="text-center">{number}</div>;
        },
        fixed: "left",
      });
    }

    return columns;
  }, [columnDefs, options]);
};

// Custom hook to create table search
export const useTableSearch = ({ searchKey, placeholder = "Хайх" }) => {
  const [searchParams] = useSearchParams();

  const filterIcon = () => {
    const searchValue = searchParams.get(searchKey);
    const isFiltered = !!(searchValue && searchValue.trim() !== "");

    return (
      <SearchOutlined
        style={{
          color: isFiltered ? "#1677ff" : "#0000004B",
        }}
      />
    );
  };

  const filterDropdown = (props) => (
    <SearchDropdown
      {...props}
      placeholder={placeholder}
      searchKey={searchKey}
    />
  );

  return {
    key: searchKey,
    filterIcon,
    placeholder,
    filterDropdown,
  };
};

export const getFilterSearchProps = (
  { searchKey, placeholder = "Хайх" },
  searchParams,
) => {
  const filterIcon = () => {
    const searchValue = searchParams.get(searchKey);
    const isFiltered = !!(searchValue && searchValue.trim() !== "");

    return (
      <SearchOutlined
        style={{
          color: isFiltered ? "#1677ff" : "#0000004B",
        }}
      />
    );
  };

  const filterDropdown = (props) => (
    <SearchDropdown
      {...props}
      placeholder={placeholder}
      searchKey={searchKey}
    />
  );

  return {
    key: searchKey,
    filterIcon,
    placeholder,
    filterDropdown,
  };
};

function renderEmpty(componentName) {
  if (componentName === "Table.filter") {
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description="No Filter(Custom)"
      />
    );
  }
}
