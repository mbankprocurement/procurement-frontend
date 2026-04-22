import { useLazyQuery, useQuery } from "@apollo/client";
import { Cascader, Skeleton } from "antd";
import { useState } from "react";
import {
  GET_PARENT_CATEGORIES,
  GET_SUB_CATEGORIES,
} from "../../../system/graphql/queries";
import { useSearchParams } from "react-router-dom";

export const SearchByCateggory = () => {
  const [options, setOptions] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const defaultValues = parseCategoryParams(searchParams.get("categoryCode"));

  const onCompleted = (data) => {
    const topLevelOptions = data.getParentCategories.map((cat) => ({
      label: cat.code + " - " + cat.name,
      value: cat._id,
      isLeaf: false,
    }));
    setOptions(topLevelOptions);
  };

  const { loading } = useQuery(GET_PARENT_CATEGORIES, {
    variables: {
      requireActive: true,
    },
    onCompleted,
  });

  const [getSubCategories] = useLazyQuery(GET_SUB_CATEGORIES);

  if (loading) {
    return <Skeleton.Input />;
  }

  const handleChange = (values) => {
    const newParams = new URLSearchParams(searchParams);

    // // Clear existing category parameters first
    newParams.delete("categoryCode");

    // For each subarray in `values`, join it with commas and append as a new categoryCode param
    const subArrays = [];
    values.forEach((subarray) => {
      subArrays.push(subarray.join(","));
    });
    newParams.set("categoryCode", subArrays.join("&"));

    setSearchParams(newParams);
  };

  // load options asynchronously
  const loadData = (selectedOptions) => {
    const targetOption = selectedOptions[selectedOptions.length - 1];
    targetOption.loading = true;

    getSubCategories({
      variables: {
        parentId: targetOption.value,
      },
      onCompleted: ({ getSubCategories }) => {
        targetOption.loading = false;

        targetOption.children = getSubCategories.map((sub) => ({
          label: sub.code + " - " + sub.name,
          value: sub._id,
          isLeaf: !sub.hasChildren,
        }));

        setOptions([...options]);
      },
    });
  };

  return (
    <Cascader
      defaultValue={defaultValues}
      options={options}
      loadData={loadData}
      multiple
      maxTagCount="responsive"
      placement="bottomRight"
      showCheckedStrategy={Cascader.SHOW_PARENT}
      popupClassName="max-w-[600px] w-[600px]"
      onChange={handleChange}
      placeholder="Ангилал"
    />
  );
};

function parseCategoryParams(str) {
  if (!str) return null;

  return str.split("&").map((item) => {
    // If there's a comma, split into an array
    if (item.includes(",")) {
      return item.split(",");
    }
    // Otherwise, just return the single string
    return [item];
  });
}
