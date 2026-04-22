export const formatLocationOption = (location) => {
  const { city, district, khoroo, apartment } = location.address;
  return {
    label: `${apartment}, ${district.name}, ${khoroo.name}, ${city.name}`,
    value: location._id,
  };
};

export const sortOptionsByLabel = (options) => {
  return [...options].sort((a, b) => a.label.localeCompare(b.label));
};

export const getFilteredOptions = (options, locations, currentValue) => {
  return options.filter((option) => {
    const isAlreadySelected = locations?.includes(option.value);
    const isThisRowsValue = option.value === currentValue;
    return !isAlreadySelected || isThisRowsValue;
  });
};

export const validateLocationsArray = (_, value) => {
  if (!value || value.length === 0) {
    return Promise.reject(new Error("Байршил сонгоно уу!"));
  }

  const hasEmptyLocation = value.some(
    (location) =>
      location === null || location === undefined || location === "",
  );

  if (hasEmptyLocation) {
    return Promise.reject(new Error("Байршил сонгоно уу!"));
  }

  return Promise.resolve();
};
