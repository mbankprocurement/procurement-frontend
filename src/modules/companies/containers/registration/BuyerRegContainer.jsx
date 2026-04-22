import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";

import { queries } from "../../graphql";
import { Loading } from "../../../common/components";
import BuyerRegistration from "../../components/registration/buyer/BuyerRegistration";

export const Component = () => {
  const { data, loading, error } = useQuery(queries.companyDetail, {
    variables: {
      _id: useParams().id,
    },
  });

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return <BuyerRegistration data={data.companyDetail} />;
};
