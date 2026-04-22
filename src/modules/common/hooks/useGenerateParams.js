import { useSearchParams } from "react-router-dom";
import dayjs from "dayjs"; // Ensure dayjs is imported in your project

const parseValue = (val, paramKey) => {
  if (val === "") return val;
  if (paramKey === "dateRange") {
    const dates = val.split(",").map((dateString) => dayjs(dateString));
    return dates.length === 2 ? dates : val; // Return array of dayjs objects if valid, otherwise return original string
  }
  return isNaN(Number(val)) ? val : Number(val);
};

export const useGenerateParams = (defaultValues = {}) => {
  const [searchParams] = useSearchParams();

  const parsedParams = Array.from(searchParams.entries()).reduce(
    (acc, [key, value]) => {
      if (key in acc) {
        acc[key] = Array.isArray(acc[key])
          ? [...acc[key], parseValue(value, key)]
          : [parseValue(acc[key], key), parseValue(value, key)];
      } else {
        acc[key] = parseValue(value, key);
      }
      return acc;
    },
    {},
  );

  return {
    ...defaultValues,
    ...parsedParams,
  };
};
