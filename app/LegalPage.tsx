import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="legal">
        <div className="wrap legal-wrap">
          <h1 className="display legal-h1">{title}</h1>
          <p className="legal-updated">Last updated {updated}</p>
          <div className="legal-body">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
