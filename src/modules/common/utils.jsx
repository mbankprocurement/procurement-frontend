import dayjs from "dayjs";
import { Suspense } from "react";
import {
  dateFormat,
  dateTimeFormat,
  timeFormat,
  USER_ROLES,
  yearMonthFormat,
} from "./consts";

const { VITE_API_URL } = import.meta.env;

export const readFileUrl = (file) => {
  const { url, response, name } = file || {};

  let key = encodeURIComponent(url ?? response);
  let fileName = encodeURIComponent(name);

  if (ieVersion()) {
    key = encodeURI(url);
    fileName = encodeURI(name);
  }

  return `${VITE_API_URL}/uploaded-file-read?key=${key}&name=${fileName}`;
};

function ieVersion() {
  var ua = window.navigator.userAgent;

  if (ua.indexOf("Trident/7.0") > -1) return 11;
  else if (ua.indexOf("Trident/6.0") > -1) return 10;
  else if (ua.indexOf("Trident/5.0") > -1) return 9;
  else return 0; // not IE9, 10 or 11
}

export const getUploadActionUrl = () => `${VITE_API_URL}/uploadto`;

export const formattedTime = (date) => dayjs(date).format(timeFormat);
export const formattedDateTime = (date) => dayjs(date).format(dateTimeFormat);
export const formattedDate = (date) => dayjs(date).format(dateFormat);
export const formattedYearMonth = (date) => dayjs(date).format(yearMonthFormat);

export const requireSuperAdmin = ({ role }) => role === "superadmin";

export function withLazyLoading(
  LazyComponent,
  LoadingComponent = () => <div>Loading...</div>,
) {
  return function WithLazyLoading(props) {
    const { fallback = <LoadingComponent />, ...rest } = props;
    return (
      <Suspense fallback={fallback}>
        <LazyComponent {...rest} />
      </Suspense>
    );
  };
}

export const isNumber = (number) =>
  typeof number === "number" && !Number.isNaN(number);

export const createSelectOptions = (
  data,
  labelKey,
  valueKey = "_id",
  iconKey,
) => {
  if (!Array.isArray(data)) return [];

  return data.map((item) => ({
    label: item[labelKey],
    value: item[valueKey],
    image: item[iconKey],
    ...item,
  }));
};

export const isSuperAdmin = (user) => user.role === USER_ROLES.SUPERADMIN;

export const generateQueryParams = (searchParams) => {
  const DEFAULT_PAGE = 1;
  const DEFAULT_PER_PAGE = 20;
  const PAGE_PARAM = "page";
  const PER_PAGE_PARAM = "perPage";

  const page = parseInt(searchParams.get(PAGE_PARAM), 10) || DEFAULT_PAGE;
  const perPage =
    parseInt(searchParams.get(PER_PAGE_PARAM), 10) || DEFAULT_PER_PAGE;

  const uniqueKeys = [...new Set(searchParams.keys())].filter(
    (key) => key !== PAGE_PARAM && key !== PER_PAGE_PARAM,
  );

  const variables = {};
  uniqueKeys.forEach((key) => {
    const values = searchParams.getAll(key);

    const validValues = values.filter((value) => value !== "");

    if (validValues.length === 1) {
      // If only one valid value, assign it directly
      variables[key] = validValues[0];
    } else if (validValues.length > 1) {
      // If multiple valid values, assign the array
      variables[key] = validValues;
    }
  });

  return {
    ...variables,
    page,
    perPage,
  };
};
