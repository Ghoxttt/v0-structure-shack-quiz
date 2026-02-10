import { Activity } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">Anatomy Quiz Hub</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Built for students, by students. Study smarter, not harder.
        </p>
      </div>
    </footer>
  );
}
