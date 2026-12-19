"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Switch from "@radix-ui/react-switch";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const CONSENT_STORAGE_KEY = "btsw_cookie_consent_v1";

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export function CookieConsentBanner() {
  const [visible, setVisible] = React.useState(false);
  const [manageOpen, setManageOpen] = React.useState(false);
  const [analytics, setAnalytics] = React.useState(false);
  const [marketing, setMarketing] = React.useState(false);

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const savePreferences = (next: Omit<CookiePreferences, "updatedAt">) => {
    const payload: CookiePreferences = {
      ...next,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
      document.cookie = `btsw_consent_analytics=${next.analytics ? "1" : "0"}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // Ignore storage failure in restricted browsing contexts
    }
    setVisible(false);
    setManageOpen(false);
  };

  if (!visible) return null;

  return (
    <>
      <div
        role="region"
        aria-label="Cookie preferences"
        className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-2xl border border-border bg-background p-5 shadow-dropdown sm:p-6"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
              <Cookie className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-foreground">
                We respect your privacy
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                We use essential cookies to keep your cart and currency preference working.
                Optional analytics and marketing cookies stay off unless you choose to allow them.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setManageOpen(true)}
            >
              Manage
            </Button>
            <Button
              type="button"
              variant="dark"
              size="sm"
              onClick={() =>
                savePreferences({ essential: true, analytics: false, marketing: false })
              }
            >
              Reject All
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() =>
                savePreferences({ essential: true, analytics: true, marketing: true })
              }
            >
              Accept All
            </Button>
          </div>
        </div>
      </div>

      <Dialog.Root open={manageOpen} onOpenChange={setManageOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-surface-dark/50 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-background p-6 shadow-dropdown">
            <div className="flex items-center justify-between">
              <Dialog.Title className="font-display text-xl font-bold text-foreground">
                Cookie Preferences
              </Dialog.Title>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close cookie preferences"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-surface-subtle cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>
            </div>

            <Dialog.Description className="mt-2 text-sm text-muted-foreground">
              Choose which cookies you want to allow on BTSW Marketplace.
            </Dialog.Description>

            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-border-subtle p-4">
                <div>
                  <p className="text-sm font-bold text-foreground">Essential Cookies</p>
                  <p className="text-xs text-muted-foreground">
                    Required for sign-in sessions, cart items, and currency switching.
                  </p>
                </div>
                <span className="text-xs font-bold text-success">Always On</span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-border-subtle p-4">
                <div className="pr-4">
                  <p className="text-sm font-bold text-foreground">Analytics Cookies</p>
                  <p className="text-xs text-muted-foreground">
                    Helps us understand which STEM categories schools search most.
                  </p>
                </div>
                <Switch.Root
                  checked={analytics}
                  onCheckedChange={setAnalytics}
                  aria-label="Toggle analytics cookies"
                  className="relative h-6 w-11 shrink-0 rounded-full bg-border transition-colors data-[state=checked]:bg-primary cursor-pointer"
                >
                  <Switch.Thumb className="block h-5 w-5 translate-x-0.5 rounded-full bg-background transition-transform data-[state=checked]:translate-x-5" />
                </Switch.Root>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-border-subtle p-4">
                <div className="pr-4">
                  <p className="text-sm font-bold text-foreground">Marketing Cookies</p>
                  <p className="text-xs text-muted-foreground">
                    Used to measure outreach campaigns for schools and STEM suppliers.
                  </p>
                </div>
                <Switch.Root
                  checked={marketing}
                  onCheckedChange={setMarketing}
                  aria-label="Toggle marketing cookies"
                  className="relative h-6 w-11 shrink-0 rounded-full bg-border transition-colors data-[state=checked]:bg-primary cursor-pointer"
                >
                  <Switch.Thumb className="block h-5 w-5 translate-x-0.5 rounded-full bg-background transition-transform data-[state=checked]:translate-x-5" />
                </Switch.Root>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  savePreferences({ essential: true, analytics: false, marketing: false })
                }
              >
                Reject Optional
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => savePreferences({ essential: true, analytics, marketing })}
              >
                Save Preferences
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
