import PropTypes from "prop-types";

export const DotsPropTypes = {
  images: PropTypes.arrayOf(
    PropTypes.shape({
      url: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
    }),
  ).isRequired,
  activeSlide: PropTypes.number.isRequired,
};
