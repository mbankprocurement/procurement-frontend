const requiredRules = {
  required: true,
  whitespace: true,
};
const commonRequiredRules = {
  required: true,
};

const numberRules = {
  pattern: /^[0-9]+$/,
  message: "Зөвхөн тоо оруулна уу",
  required: true,
};

const englishRules = {
  pattern: /^[A-Za-z0-9-\s]+$/,
  message: "Зөвхөн Англи үсэг оруулна уу",
};

const cyrillicRules = {
  pattern: /^[\u0400-\u04FF\s-]+$/,
  message: "Зөвхөн кирилл үсэг оруулна уу.",
};

const cyrillicAndNumberRules = {
  pattern: /^[\u0400-\u04FF0-9\s-]+$/,
  message: "Зөвхөн кирилл үсэг + тоо оруулна уу.",
};

const passwordRules = [
  {
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
    message: "Том, жижиг үсэг, тэмдэгт агуулсан байх ёстой",
  },
  {
    min: 8,
    message: "Нууц үг хамгийн багадаа 8 тэмдэгт байх ёстой",
  },
];

export {
  requiredRules,
  numberRules,
  englishRules,
  cyrillicRules,
  cyrillicAndNumberRules,
  commonRequiredRules,
  passwordRules,
};
