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
  const normalized = String(status || "")
    .trim()
    .toUpperCase();
  const label =
    typeof status === "string" && status.length > 0
      ? `${status.charAt(0).toUpperCase()}${status.slice(1).toLowerCase()}`
      : "—";

  const getVariant = () => {
    switch (normalized) {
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
    switch (normalized) {
      case "PUBLISHED":
        return "bg-green-100 text-green-800 border-green-200";
      case "APPROVED":
        return "bg-green-100 text-green-800 border-green-200";
      case "DRAFT":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "ARCHIVED":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "PENDING":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "REJECTED":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <Badge
      variant="outline"
      className={cn(
        getStatusColor(),
        className,
        "font-medium px-2 py-1 rounded-full"
      )}
    >
      {label}
    </Badge>
  );
}

export default StatusBadge;
