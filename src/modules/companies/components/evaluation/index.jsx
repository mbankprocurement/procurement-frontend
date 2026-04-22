import { Card, Rate, Divider, Button } from "antd";
import { useState, Fragment, lazy } from "react";
import { Loading, Paginator } from "../../../common/components";
import { isNumber, withLazyLoading } from "../../../common/utils";

import {
  calculateTotalAverage,
  calculateAllAverage,
} from "../../../evaluations/utils";
import {
  evaluationShowOptions,
  evaluationTypes,
} from "../../../evaluations/constants";

import Evaluation from "../../../evaluations/components/Evaluation";
import {
  useEvaluationsByCompany,
  useEvaluationsCountByCompany,
} from "../../../evaluations/hooks";
import { useGenerateParams } from "../../../common/hooks/useGenerateParams";

export default function Evaluations() {
  const { evaluations, loading } = useEvaluationsByCompany({
    variables: useGenerateParams(),
  });
  const { evaluationsCount } = useEvaluationsCountByCompany();

  if (loading) {
    return <Loading />;
  }

  return (
    <Card>
      <AllScores evaluations={evaluations} />

      {evaluations.map((evaluation) => (
        <Evaluation
          key={evaluation._id}
          evaluation={evaluation}
          evaluationsCount={evaluationsCount}
        />
      ))}
      <Paginator total={evaluationsCount} />
    </Card>
  );
}

function AllScores({ evaluations = [] }) {
  const totalAverage = calculateTotalAverage(evaluations) || 0;
  const allAverages = calculateAllAverage(evaluations) || [];
  const [open, setOpen] = useState(false);
  const tooltips = evaluationShowOptions.map((option) => option.label);

  const renderScore = ({ label, value }) => {
    const score = allAverages[value];
    return isNumber(score) ? (
      <div className="flex flex-col items-center gap-0 md:flex-row md:gap-4">
        <span className="min-w-[70px]">{label}</span>
        <Rate disabled value={score} allowHalf tooltips={tooltips} />
        <span>{score?.toFixed(1)}</span>
      </div>
    ) : null;
  };

  const EvaluationModal = withLazyLoading(
    lazy(() => import("../../../evaluations/components/CreateEvaluation")),
    Loading,
  );

  const toggleModal = () => {
    setOpen(!open);
  };

  return (
    <div className="flex flex-col md:flex-row">
      <>
        <div className="flex flex-col gap-2">
          <span className="font-semibold">Нэгдсэн үнэлгээ</span>
          <span className="flex items-center gap-2">
            <span className="font-bold text-secondary-blue">
              {totalAverage.toFixed(1)}
            </span>
            <Rate
              disabled
              value={totalAverage}
              allowHalf
              className="text-secondary-blue"
              tooltips={tooltips}
            />
          </span>
          <span>Нийт үнэлгээ: {evaluations?.length || 0}</span>
        </div>

        <div className="lg:ml-10">
          <Divider type="vertical" className="hidden min-h-full md:block" />
          <Divider className="block min-h-full md:hidden" />
        </div>

        <div className="flex flex-1 flex-col lg:ml-10">
          {evaluationTypes.map((option) => (
            <Fragment key={option.value}>{renderScore(option)}</Fragment>
          ))}
        </div>
      </>
      <Button onClick={toggleModal} type="primary">
        Үнэлгээ өгөх
      </Button>

      {open && <EvaluationModal open={open} toggleModal={toggleModal} />}
    </div>
  );
}
