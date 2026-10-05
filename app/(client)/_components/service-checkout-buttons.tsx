"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { useRole } from "@/hooks/useRole";

const checkoutRouteByRole = {
  user: "/dashboard/user-dashboard/services/service-selection",
  client: "/dashboard/client-dashboard/services/service-selection",
} as const;

export default function ServiceCheckoutButtons() {
  const { role } = useRole();

  const checkoutHref =
    (role && checkoutRouteByRole[role as keyof typeof checkoutRouteByRole]) ||
    "/auth/register";

  return (
    <>
      <Button asChild className="w-full bg-black text-white mb-4 cursor-pointer">
        <Link href={checkoutHref}>Checkout</Link>
      </Button>
      <Button asChild variant="outline" className="w-full cursor-pointer">
        <Link href="/book-demo">Schedule a Demo</Link>
      </Button>
    </>
  );
}
