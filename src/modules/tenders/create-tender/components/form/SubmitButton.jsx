import { Button } from "@/components/ui/button";

export default function SubmitButton({ label, onClick, loading }) {
  return (
    <Button
      htmlType="submit"
      type="primary"
      loading={loading}
      onClick={onClick}
    >
      {label}
    </Button>
  );
}
