"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * @param {{
 *  status: "DRAFT"|"PUBLISHED"|"ARCHIVED"|"PENDING"|"APPROVED"|"REJECTED",
 *  className?: string
 * }} props
 */
export function StatusBadge({ status, className }) {
  const getVariant = () => {
    switch (status) {
      case "PUBLISHED":
        return "default";
      case "APPROVED":
        return "default";
      case "DRAFT":
        return "secondary";
      case "ARCHIVED":
        return "outline";
      case "PENDING":
        return "secondary";
      case "REJECTED":
        return "destructive";
      default:
        return "secondary";
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "PUBLISHED":
        return "bg-success text-success-foreground";
      case "APPROVED":
        return "bg-success text-success-foreground";
      case "DRAFT":
        return "bg-secondary text-secondary-foreground";
      case "ARCHIVED":
        return "bg-warning text-warning-foreground";
      case "PENDING":
        return "bg-warning text-warning-foreground";
      case "REJECTED":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <Badge
      variant={getVariant()}
      className={cn(getStatusColor(), className, "text-white")}
    >
      {status}
    </Badge>
  );
}

export default StatusBadge;
