import PropTypes from "prop-types";

export const DELIVERY_KINDS = [
  {
    value: "commodity",
    label: "Бараа",
  },
  {
    value: "service",
    label: "Ажил үйлчилгээ",
  },
];

export const LOCATION_TYPES = {
  SELECTED: "selected",
  MANUAL: "manual",
};

export const LOCATION_TYPE_OPTIONS = [
  { label: "Сонгох", value: LOCATION_TYPES.SELECTED },
  { label: "Бичих", value: LOCATION_TYPES.MANUAL },
];

export const VALIDATION_MESSAGES = {
  LOCATION_REQUIRED: "Байршил сонгоно уу!",
  LOCATION_INPUT_REQUIRED: "Байршил оруулна уу",
  DELIVERY_KIND_REQUIRED: "Худалдан авалтын төрөл сонгоно уу!",
  DATE_REQUIRED: "Эхлэх эсвэл дуусах огнооны аль нэгийг заавал сонгоно уу!",
  END_DATE_AFTER_START: "Дуусах огноо эхлэх огнооноос хойш байх ёстой!",
};

export const VALIDATION_RULES = {
  deliveryKind: {
    required: true,
    message: VALIDATION_MESSAGES.DELIVERY_KIND_REQUIRED,
  },
  location: {
    required: true,
    message: VALIDATION_MESSAGES.LOCATION_REQUIRED,
  },
  manualLocation: {
    required: true,
    message: VALIDATION_MESSAGES.LOCATION_INPUT_REQUIRED,
  },
};

export const DATE_VALIDATOR = (getFieldValue) => ({
  validator(_, value) {
    const startDate = getFieldValue(["delivery", "startDate"]);
    const endDate = getFieldValue(["delivery", "endDate"]);

    if (!value && !startDate && !endDate) {
      return Promise.reject(new Error(VALIDATION_MESSAGES.DATE_REQUIRED));
    }

    if (value && startDate && value < startDate) {
      return Promise.reject(
        new Error(VALIDATION_MESSAGES.END_DATE_AFTER_START),
      );
    }

    return Promise.resolve();
  },
});

export const locationPropTypes = {
  addressData: PropTypes.shape({
    results: PropTypes.arrayOf(
      PropTypes.shape({
        _id: PropTypes.string.isRequired,
        address: PropTypes.shape({
          city: PropTypes.shape({
            name: PropTypes.string.isRequired,
          }).isRequired,
          district: PropTypes.shape({
            name: PropTypes.string.isRequired,
          }).isRequired,
          khoroo: PropTypes.shape({
            name: PropTypes.string.isRequired,
          }).isRequired,
          apartment: PropTypes.string.isRequired,
        }).isRequired,
      }),
    ),
  }),
  loading: PropTypes.bool.isRequired,
};
