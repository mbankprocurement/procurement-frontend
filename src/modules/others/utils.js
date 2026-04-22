import { Alert } from "../common/components";

export const formatWithCommas = (number) => {
  let numberStr = String(number);

  let parts = numberStr.split(".");
  let integerStr = parts[0];
  let integerParts = [];
  while (integerStr.length > 0) {
    integerParts.unshift(integerStr.slice(-3));
    integerStr = integerStr.slice(0, -3);
  }

  parts[0] = integerParts.join(",");

  if (parts[1]) {
    parts[1] = parts[1].slice(0, 2);
  }

  return parts.join(".");
};

export const handleForm = (
  { username, password },
  setResult,
  setTransactionLast,
) => {
  let formdata = new FormData();

  formdata.append("username", username);
  formdata.append("password", password);

  fetch("https://api.mcs.mn/partner-card/token", {
    method: "POST",
    body: formdata,
    redirect: "follow",
  })
    .then((response) => response.text())
    .then((result) => {
      const data = JSON.parse(result);

      if (data.detail === "Incorrect cardnumber or pin") {
        return Alert.error("Картын дугаар эсвэл нууц үг буруу.");
      }

      Alert.success("Амжилттай.");

      setResult(data);

      fetch("https://api.mcs.mn/partner-card/transaction/last", {
        method: "POST",
        redirect: "follow",
        headers: {
          Authorization: `Bearer ${data?.access_token}`,
          "Content-Type": "application/json",
        },
      })
        .then((response) => response.text())
        .then((result) => {
          setTransactionLast(JSON.parse(result));
          localStorage.setItem("transactionLast", result);
        })
        .catch(() => Alert.error("Алдаа гарлаа."));
      localStorage.setItem("cardData", result);
    })
    .catch(() => Alert.error("Алдаа гарлаа."));
};

export const fetchTransactionLast = async (token, setTransactionLast) => {
  if (!token) return null;
  fetch("https://api.mcs.mn/partner-card/transaction/last", {
    method: "POST",
    redirect: "follow",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  })
    .then((response) => response.text())
    .then((result) => {
      setTransactionLast(JSON.parse(result));
      localStorage.setItem("transactionLast", result);
    })
    .catch(() => Alert.error("Алдаа гарлаа."));
};

export const getTransactionDataByDate = (
  token,
  setTransactionLast,
  { startDate, endDate },
) => {
  fetch(
    `https://api.mcs.mn/partner-card/transaction/bydate?start_date=${startDate}&end_date=${endDate}`,
    {
      method: "POST",
      redirect: "follow",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    },
  )
    .then((response) => response.text())
    .then((result) => {
      if (JSON.parse(result).detail) {
        return Alert.error(JSON.parse(result).detail);
      }

      localStorage.removeItem("transactionLast");
      setTransactionLast(JSON.parse(result));
    })
    .catch((e) => Alert.error("Алдаа гарлаа."));
};
