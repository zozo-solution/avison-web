import Link from "next/link";
import { btn } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page py-28 text-center">
      <div className="font-display text-7xl font-bold text-accent">404</div>
      <h1 className="mt-4 font-display text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">The page you're looking for doesn't exist or has moved.</p>
      <Link href="/" className={btn("primary", "lg", "mt-8")}>Back home</Link>
    </div>
  );
}
