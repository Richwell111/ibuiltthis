export default function Footer() {
  // This gets the current year automatically (e.g., 2025)
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/20 py-12">
      <div className="wrapper flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-sm text-muted-foreground">
          © {currentYear} iBuiltThis Inc. All rights reserved.
        </p>

        {/* Optional: Add small links often found in footers */}
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
