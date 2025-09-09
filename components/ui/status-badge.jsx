"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * @param {{ status: "DRAFT"|"PUBLISHED"|"ARCHIVED", className?: string }} props
 */
export function StatusBadge({ status, className }) {
  const getVariant = () => {
    switch (status) {
      case "PUBLISHED":
        return "default";
      case "DRAFT":
        return "secondary";
      case "ARCHIVED":
        return "outline";
      default:
        return "secondary";
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "PUBLISHED":
        return "bg-success text-success-foreground";
      case "DRAFT":
        return "bg-secondary text-secondary-foreground";
      case "ARCHIVED":
        return "bg-warning text-warning-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <Badge variant={getVariant()} className={cn(getStatusColor(), className)}>
      {status}
    </Badge>
  );
}

export default StatusBadge;
