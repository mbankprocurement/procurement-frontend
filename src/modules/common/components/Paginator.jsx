import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { Pagination } from "antd";

const Paginator = ({ total, ...props }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const pageParamName = () => `${props.paramPrefix || ""}page`;
  const perPageParamName = () => `${props.paramPrefix || ""}perPage`;

  let perPage = parseInt(searchParams.get(perPageParamName()));
  let page = parseInt(searchParams.get(pageParamName()));

  perPage = perPage ? parseInt(perPage, 10) : 20;
  page = page ? parseInt(page, 10) : 1;

  const onChange = (current, pageSize) => {
    const urlParams = new URLSearchParams(location.search);
    urlParams.set([pageParamName()], current);
    urlParams.set([perPageParamName()], pageSize);
    navigate(`?${urlParams.toString()}`, { replace: true });
  };

  return (
    <Pagination
      className="my-3"
      showSizeChanger
      total={total}
      current={page}
      pageSize={perPage}
      pageSizeOptions={["10", "15", "20", "30", "50", "100"]}
      onShowSizeChange={(current, pageSize) => onChange(current, pageSize)}
      onChange={(current, pageSize) => onChange(current, pageSize)}
      showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} items`}
    />
  );
};

export default Paginator;
