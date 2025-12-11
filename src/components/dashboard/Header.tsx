import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Droplets, Menu } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 z-10">
      <nav className="flex w-full items-center justify-between">
        <div className="flex items-center gap-2">
          <Droplets className="h-6 w-6 text-primary" />
          <h1 className="text-lg font-bold tracking-tight">GLP-1 Companion</h1>
        </div>
        {/* Mobile nav could be added here if needed */}
      </nav>
    </header>
  );
}
