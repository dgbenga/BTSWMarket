"use client";

import * as React from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function RouteProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [animatingKey, setAnimatingKey] = React.useState(0);

  React.useEffect(() => {
    setAnimatingKey((prev) => prev + 1);
  }, [pathname, searchParams]);

  if (animatingKey === 0) return null;

  return (
    <div
      key={animatingKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-primary animate-route-bar"
    />
  );
}
