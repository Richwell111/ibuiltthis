"use client";

import { CheckCircleIcon, XCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  approveProductAction,
  rejectProductAction,
} from "@/lib/admin/admin-actions";
import { ProductType } from "@/types";
import { toast } from "sonner";
import { useTransition } from "react";

export default function AdminActions({
  status,
  productId,
}: {
  status: string;
  productId: ProductType["id"];
}) {
  const [isPending, startTransition] = useTransition();

  const handleApprove = () => {
    startTransition(async () => {
      try {
        await approveProductAction(productId);
        toast.success("Product approved successfully ✅");
      } catch (error) {
        toast.error("Failed to approve product ❌");
      }
    });
  };

  const handleReject = () => {
    startTransition(async () => {
      try {
        await rejectProductAction(productId);
        toast.success("Product rejected ❌");
      } catch (error) {
        toast.error("Failed to reject product");
      }
    });
  };

  return (
    <div className="space-y-2">
      {status === "pending" && (
        <div className="flex gap-2">
          <Button
            variant="default"
            className="hover:cursor-pointer"
            onClick={handleApprove}
            disabled={isPending}
          >
            <CheckCircleIcon className="size-4" />
            Approve
          </Button>

          <Button
            variant="destructive"
            className="hover:cursor-pointer"
            onClick={handleReject}
            disabled={isPending}
          >
            <XCircleIcon className="size-4" />
            Reject
          </Button>
        </div>
      )}
    </div>
  );
}
