import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getPageSectionsConfig } from "@/lib/actions";
import { getSectionContent } from "@/lib/cms";

export const revalidate = 0;

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sectionsConfig, headerContent] = await Promise.all([
    getPageSectionsConfig(false),
    getSectionContent("header"),
  ]);
  const showHeader = sectionsConfig?.showHeader !== false;
  const showFooter = sectionsConfig?.showFooter !== false;

  return (
    <div className="flex flex-col min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      {showHeader && <Navbar header={headerContent} />}
      <main id="main-content" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  );
}
