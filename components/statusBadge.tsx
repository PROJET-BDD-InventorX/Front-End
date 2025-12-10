import { LoanStatus, RequestStatus } from "@/lib/types";
import { Badge } from "./ui/badge";
import { loanLabelFormatter } from "@/lib/utils";

export default function StatusBadge({
  status,
}: {
  status: RequestStatus | LoanStatus;
}) {
  const variant = () => {
    switch (status) {
      case "processed":
        return "success";
      case "pending":
        return "pending";
      // case "REJECTED":
      //     return "destructive";
      // case "RETURNED":
      //     return "default";
      default:
        return "outline";
    }
  };
  return <Badge variant={variant()}>{loanLabelFormatter(status)}</Badge>;
}
