import { useSearchParams } from "react-router-dom";

export const useTenderStatus = () => {
  const [searchParams] = useSearchParams();

  return searchParams.get("status");
};
