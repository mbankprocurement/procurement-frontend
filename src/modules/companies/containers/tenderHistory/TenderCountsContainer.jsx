import { useSearchParams, useParams } from "react-router-dom";
import { useQuery } from "@apollo/client";

import { generateVariables } from "../../utils";
import { queries } from "../../graphql";
import TenderCounts from "../../components/tenderHistory/TenderCounts";

export default function TenderCountsContainer() {
  const [searchParams] = useSearchParams();
  const queryVariables = generateVariables(searchParams);
  const { data, loading, error } = useQuery(
    queries.COMPANY_TENDER_COUNTS_BY_ID,
    {
      variables: {
        companyId: useParams().id,
        ...queryVariables,
      },
    },
  );

  return (
    <TenderCounts
      counts={data?.tenderCountsById}
      loading={loading}
      error={error}
    />
  );
}
