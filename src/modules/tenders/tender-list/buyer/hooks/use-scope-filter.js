import { useSearchParams } from "react-router-dom";
import { useCallback } from "react";

const DEFAULT_SCOPE = "personal";
const QUERY_PARAMS = {
  SCOPE: "scope",
  PAGE: "page",
  PER_PAGE: "perPage",
};

export const useScopeFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentScope = searchParams.get(QUERY_PARAMS.SCOPE) || DEFAULT_SCOPE;

  const updateScope = useCallback(
    (value) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set(QUERY_PARAMS.SCOPE, value);
        next.delete(QUERY_PARAMS.PAGE);
        next.delete(QUERY_PARAMS.PER_PAGE);
        return next;
      });
    },
    [searchParams, setSearchParams],
  );

  return {
    currentScope,
    updateScope,
  };
};
