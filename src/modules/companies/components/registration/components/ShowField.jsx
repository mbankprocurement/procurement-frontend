// Show field if fields value is not equal to undefined

export const ShowField = ({ render, value, ignoreChecks }) => {
  if (ignoreChecks) {
    return render();
  }

  const isEmpty =
    value === undefined ||
    value === null ||
    (typeof value === "string" && !value.trim()) ||
    (Array.isArray(value) && !value.length) ||
    (typeof value === "object" && value && !Object.keys(value).length) ||
    value === false;

  return isEmpty ? null : render();
};
