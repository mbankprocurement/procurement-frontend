import { Loading, Paginator } from "../../common/components";
import Evaluation from "../components/Evaluation";
import { useEvaluations, useEvaluationsCount } from "../hooks";
import { useGenerateParams } from "../../common/hooks/useGenerateParams";

export default function EvaluationsList({ segment }) {
  const mine = segment === "me";

  const variables = useGenerateParams({
    mine,
    status: ["confirmed"],
  });

  const { evaluations, loading } = useEvaluations({
    variables: {
      ...variables,
      sortField: "createdAt",
      sortDirection: -1,
    },
  });
  const { mineCount, groupCount } = useEvaluationsCount();

  if (loading) {
    return <Loading />;
  }

  const total = mine ? mineCount : groupCount;

  return (
    <section className="mt-4">
      {evaluations.map((evaluation) => {
        return (
          <Evaluation
            evaluation={evaluation}
            key={evaluation._id}
            showSupplier={true}
          />
        );
      })}
      <Paginator total={total} />
    </section>
  );
}
