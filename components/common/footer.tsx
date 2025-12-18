import { connection } from "next/server";

export default async function Footer() {
  // This tells Next.js to render this specifically when a user connects
  await connection();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/20 py-12">
      <div className="wrapper flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-sm text-muted-foreground">
          © {currentYear} iBuiltThis Inc. All rights reserved.
        </p>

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
