import { LoanStatus, RequestStatus } from "@/lib/types";
import { Badge } from "./ui/badge";
import { loanLabelFormatter } from "@/lib/utils";

export default function StatusBadge({
  status,
}: {
  status: RequestStatus | LoanStatus;
}) {
  const variant = () => {
    // switch (status) {
    //   case "processed":
    //     return "success";
    //   case "pending":
    //     return "pending";
    //   case "done":
    //     return "default";
    //   case "active":
    //     return "outline";
    //   default:
    //     return "outline";
    // }
    switch (status) {
      case "processed":
        return "default";
      case "pending":
        return "outline";
      case "done":
        return "success";
      case "active":
        return "outline";
      case "denied":
        return "destructive";
      case "to_collect":
        return "warning";
      default:
        return "outline";
    }
  };
  return <Badge variant={variant()}>{loanLabelFormatter(status)}</Badge>;
}
