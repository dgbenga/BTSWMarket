"use client";

import * as React from "react";
import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SupplierInquiryModal } from "@/components/molecules/supplier-inquiry-modal";

interface SupplierMessageTriggerProps {
  listingTitle: string;
  vendorName: string;
}

export function SupplierMessageTrigger({
  listingTitle,
  vendorName,
}: SupplierMessageTriggerProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button
        type="button"
        variant="outlinePrimary"
        size="md"
        onClick={() => setOpen(true)}
      >
        <MessageSquare className="h-4 w-4" />
        Send a Message
      </Button>

      <SupplierInquiryModal
        open={open}
        onOpenChange={setOpen}
        listingTitle={listingTitle}
        vendorName={vendorName}
      />
    </>
  );
}
