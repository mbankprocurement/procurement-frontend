import { useSearchParams } from "react-router-dom";
import dayjs from "dayjs";
import { useCallback, useEffect, useRef } from "react";

const QUERY_PARAMS = {
  START_DATE: "startDate",
  END_DATE: "endDate",
};

export const useDateFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initializedRef = useRef(false);
  const wasClearedRef = useRef(false);

  const startParam = searchParams.get(QUERY_PARAMS.START_DATE);
  const endParam = searchParams.get(QUERY_PARAMS.END_DATE);

  useEffect(() => {
    if (initializedRef.current) return;

    if (!startParam && !endParam) {
      const start = dayjs().startOf("year");
      const end = dayjs().endOf("year");

      setSearchParams((prev) => {
        const params = new URLSearchParams(prev);
        params.set(QUERY_PARAMS.START_DATE, start.toISOString());
        params.set(QUERY_PARAMS.END_DATE, end.toISOString());
        return params;
      });
    }

    initializedRef.current = true;
  }, [startParam, endParam, setSearchParams]);

  let dateRange = null;

  if (startParam && endParam) {
    dateRange = [dayjs(startParam), dayjs(endParam)];
  } else if (!wasClearedRef.current && initializedRef.current) {
    dateRange = [dayjs().startOf("year"), dayjs().endOf("year")];
  }

  const updateDateRange = useCallback(
    (dates) => {
      setSearchParams((prevParams) => {
        const newParams = new URLSearchParams(prevParams);

        if (dates && dates.length === 2) {
          wasClearedRef.current = false;

          newParams.set(QUERY_PARAMS.START_DATE, dates[0].toISOString());
          newParams.set(QUERY_PARAMS.END_DATE, dates[1].toISOString());
        } else {
          wasClearedRef.current = true;

          newParams.delete(QUERY_PARAMS.START_DATE);
          newParams.delete(QUERY_PARAMS.END_DATE);
        }

        newParams.delete("page");
        newParams.delete("perPage");

        return newParams;
      });
    },
    [setSearchParams],
  );

  return {
    dateRange,
    updateDateRange,
  };
};
