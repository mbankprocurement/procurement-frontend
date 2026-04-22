import { useQuery } from "@apollo/client";
import { queries } from "../../../graphql";
import CreateInfo from "./Edit";
import { Loading } from "../../../../common/components";

export function Component() {
  const { data, loading } = useQuery(queries.currentSupplier);

  if (loading) {
    return <Loading />;
  }

  return <CreateInfo data={data} />;
}
