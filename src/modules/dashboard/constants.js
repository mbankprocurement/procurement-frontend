export const columns = [
  {
    title: "Компани",
    dataIndex: "fullCompanyName",
    width: "20%",
  },
  {
    title: "Идэвхтэй",
    dataIndex: "activeTendersCount",
    sorter: (a, b) => b.activeTendersCount - a.activeTendersCount,
  },
  {
    title: "Бүртгэл хаасан",
    dataIndex: "registerClosedTendersCount",
    sorter: (a, b) =>
      b.registerClosedTendersCount - a.registerClosedTendersCount,
  },
  {
    title: "Үнэлгээ хийж байгаа",
    dataIndex: "closedTendersCount",
    sorter: (a, b) => b.closedTendersCount - a.closedTendersCount,
  },
  {
    title: "Түүх",
    dataIndex: "historyTendersCount",
    sorter: (a, b) => b.historyTendersCount - a.historyTendersCount,
  },
  {
    title: "Нийт",
    dataIndex: "totalTendersCount",
    sorter: (a, b) => b.totalTendersCount - a.totalTendersCount,
  },
];

export const generateColumns = (columns, filterConfigs) => {
  return columns.map((column) => {
    const filterConfig = filterConfigs.find(
      (config) => column.dataIndex === config.filterIndex,
    );

    return filterConfig
      ? {
          ...column,
          filters: filterConfig.filters,
          filterSearch: true,
          defaultFilteredValue: filterConfig.defaultFilteredValue,
        }
      : column;
  });
};

export const userColumns = [
  {
    title: "Компани",
    dataIndex: "companyName",
    width: "20%",
  },
  {
    title: "Ажилтан",
    dataIndex: "name",
  },
  {
    title: "Идэвхтэй",
    dataIndex: "activeTendersCount",
    sorter: (a, b) => b.activeTendersCount - a.activeTendersCount,
  },
  {
    title: "Бүртгэл хаасан",
    dataIndex: "registerClosedTendersCount",
    sorter: (a, b) =>
      b.registerClosedTendersCount - a.registerClosedTendersCount,
  },
  {
    title: "Үнэлгээ хийж байгаа",
    dataIndex: "closedTendersCount",
    sorter: (a, b) => b.closedTendersCount - a.closedTendersCount,
  },
  {
    title: "Түүх",
    dataIndex: "historyTendersCount",
    sorter: (a, b) => b.historyTendersCount - a.historyTendersCount,
  },
  {
    title: "Нийт",
    dataIndex: "totalTendersCount",
    sorter: (a, b) => b.totalTendersCount - a.totalTendersCount,
  },
];
