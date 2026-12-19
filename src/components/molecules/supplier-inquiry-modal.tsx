"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { CheckCircle2, MessageSquare, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SITE_CONFIG } from "@/config/site";
import { SupplierInquirySchema } from "@/lib/validations/cart";

interface SupplierInquiryModalProps {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  listingTitle: string;
  vendorName: string;
  defaultTopic?: string;
}

export function SupplierInquiryModal({
  open,
  onOpenChange,
  listingTitle,
  vendorName,
  defaultTopic = "",
}: SupplierInquiryModalProps) {
  const [senderName, setSenderName] = React.useState("");
  const [organization, setOrganization] = React.useState("");
  const [contact, setContact] = React.useState("");
  const [message, setMessage] = React.useState(defaultTopic);
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      setError(null);
      setSubmitted(false);
      if (defaultTopic) {
        setMessage(defaultTopic);
      }
    }
  }, [open, defaultTopic]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = SupplierInquirySchema.safeParse({
      listingTitle,
      senderName,
      organization,
      contactEmailOrPhone: contact,
      message,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please complete all fields.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello BTSW Marketplace, I am inquiring about "${listingTitle}" (${vendorName}).\nName: ${senderName}\nSchool/Org: ${organization}\nContact: ${contact}\nNote: ${message}`
  );
  const whatsappLink = `https://wa.me/2348002879522?text=${whatsappText}`;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-surface-dark/55 backdrop-blur-xs" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[60] max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-background p-5 shadow-dropdown sm:p-6">
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-primary">
                <MessageSquare className="h-4 w-4" />
              </span>
              <Dialog.Title className="font-display text-lg font-bold text-foreground">
                Message Supplier
              </Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close inquiry modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-surface-subtle cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Description className="mt-3 text-xs text-muted-foreground sm:text-sm">
            Ask <strong className="text-foreground">{vendorName}</strong> about
            availability, classroom quantities, or delivery for{" "}
            <strong className="text-foreground">{listingTitle}</strong>.
          </Dialog.Description>

          {submitted ? (
            <div className="mt-5 rounded-2xl border border-border-subtle bg-surface-subtle p-5 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-success" />
              <h3 className="mt-3 font-display text-lg font-bold text-foreground">
                Inquiry Recorded
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Our coordinator and {vendorName} have your note and will reply to{" "}
                <strong className="text-foreground">{contact}</strong>. Need an immediate
                answer? Send it via WhatsApp in one tap below.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Button asChild variant="primary" size="md">
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    Continue on WhatsApp
                  </a>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => onOpenChange(false)}
                >
                  Done
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-bold text-foreground"
                  >
                    Your Name
                  </label>
                  <Input
                    id="inquiry-name"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Mrs. Adeola"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry-org"
                    className="block text-xs font-bold text-foreground"
                  >
                    School or Organization
                  </label>
                  <Input
                    id="inquiry-org"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. Crestview High School"
                    className="mt-1.5"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-contact"
                  className="block text-xs font-bold text-foreground"
                >
                  Email Address or Phone Number
                </label>
                <Input
                  id="inquiry-contact"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={`e.g. principal@school.edu or ${SITE_CONFIG.legal.conciergePhone}`}
                  className="mt-1.5"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-bold text-foreground"
                >
                  Your Question
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your preferred dates, number of student sets, or delivery city..."
                  className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              {error ? (
                <p role="alert" className="text-xs font-semibold text-destructive">
                  {error}
                </p>
              ) : null}

              <div className="flex justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => onOpenChange(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="md">
                  <Send className="h-4 w-4" />
                  Send Inquiry
                </Button>
              </div>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
