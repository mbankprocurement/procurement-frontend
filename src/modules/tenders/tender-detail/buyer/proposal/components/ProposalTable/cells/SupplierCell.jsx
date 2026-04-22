import { Link } from "react-router-dom";
import { CompanyNameCell } from "@/modules/companies/components/list/TableCells";

export default function SupplierCell({ supplier }) {
  const { _id } = supplier;

  return (
    <Link to={`/companies/${_id}`} className="text-black">
      <CompanyNameCell {...supplier} />
    </Link>
  );
}
