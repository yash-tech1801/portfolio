import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SiteHeader } from "@/components/layout/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader onHome={false} />
      <main id="main" tabIndex={-1} className="case-page">
        <Container>
          <div className="case-heading">
            <p className="case-kicker">404</p>
            <h1>Page not found</h1>
          </div>
          <Link href="/#work" className="case-back"><span aria-hidden="true">←</span> Back to selected work</Link>
        </Container>
      </main>
    </>
  );
}
