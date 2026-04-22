import dayjs from "dayjs";
import "dayjs/locale/mn";

dayjs.locale("mn");

export default function DayjsProvider({ children }) {
  return children;
}
