import { Image } from "antd";
import { readFileUrl } from "../common/utils";

export const calculateAverage = (evaluation) => {
  const evaluationSumAndCount = {
    deliveryScore: {
      sum: null,
      count: null,
    },
    priceScore: {
      sum: null,
      count: null,
    },
    qualityScore: {
      sum: null,
      count: null,
    },
    timeScore: {
      sum: null,
      count: null,
    },
    communicationScore: {
      sum: null,
      count: null,
    },
  };

  for (const key in evaluationSumAndCount) {
    const value = evaluation[key];
    if (value !== null && value !== undefined) {
      evaluationSumAndCount[key].sum =
        (evaluationSumAndCount[key].sum || 0) + value;
      evaluationSumAndCount[key].count =
        (evaluationSumAndCount[key].count || 0) + 1;
    }
  }
  let sum, count;
  for (const key in evaluationSumAndCount) {
    const value = evaluationSumAndCount[key];
    if (value.sum !== null && value.sum !== undefined) {
      sum = (sum || 0) + value.sum;
      count = (count || 0) + 1;
    }
  }
  return sum / count;
};

export const calculateTotalAverage = (evaluations) => {
  const evaluationsTotalScores = evaluations.reduce(
    (acc, evaluation) => acc + calculateAverage(evaluation),
    0,
  );
  const totalEvaluations = evaluations.length;
  const totalAverage = evaluationsTotalScores / totalEvaluations;
  return totalAverage;
};

export const calculateAllAverage = (evaluations) => {
  const evaluationSumAndCount = {
    deliveryScore: {
      sum: null,
      count: null,
    },
    priceScore: {
      sum: null,
      count: null,
    },
    qualityScore: {
      sum: null,
      count: null,
    },
    timeScore: {
      sum: null,
      count: null,
    },
    communicationScore: {
      sum: null,
      count: null,
    },
  };

  evaluations.forEach((evaluation) => {
    for (const key in evaluationSumAndCount) {
      const value = evaluation[key];
      if (value !== undefined && value !== null) {
        evaluationSumAndCount[key].sum =
          (evaluationSumAndCount[key].sum || 0) + value;
        evaluationSumAndCount[key].count++;
      }
    }
  });

  const averages = {};
  for (const key in evaluationSumAndCount) {
    const { sum, count } = evaluationSumAndCount[key];
    averages[key] = count === 0 ? 0 : sum / count;
  }

  let totalAverage = { sum: 0, count: 0 };

  for (const key in averages) {
    if (averages[key]) {
      totalAverage.sum += averages[key];
      totalAverage.count += averages[key] === 0 ? 0 : 1;
    }
  }

  totalAverage =
    totalAverage.count === 0 ? 0 : totalAverage.sum / totalAverage.count;

  return averages;
};

export const DocumentViewer = ({ document }) => {
  const getFileType = (name) => {
    const extension = name.split(".")[1];
    const imgTypes = ["jpg", "jpeg", "png", "gif"];
    if (imgTypes.includes(extension)) {
      return "image";
    }
    return "file";
  };

  const fileUrl = readFileUrl(document);

  return (
    <div>
      {getFileType(document.name) === "image" ? (
        <Image className="rounded-xl" width={100} src={fileUrl} />
      ) : (
        <a href={fileUrl} target="_blank" rel="noreferrer">
          {document.name}
        </a>
      )}
    </div>
  );
};
