export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <p className="text-sm text-muted-foreground">
          Built with Next.js, Tailwind CSS v4, and shadcn/ui.
        </p>
        <p className="text-sm text-muted-foreground">
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
