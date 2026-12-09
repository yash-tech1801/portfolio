import Link from "next/link";
import { Container } from "./container";
import { MobileMenu, NavigationLinks } from "./mobile-menu";

export function SiteHeader({ onHome = true }: { onHome?: boolean }) {
  return (
    <header className="site-header" id="top" tabIndex={-1}>
      <Container className="site-header-inner">
        {onHome ? (
          <a className="site-wordmark" href="#home" aria-label="Yash, home">yash<span>.</span></a>
        ) : (
          <Link className="site-wordmark" href="/#home" aria-label="Yash, home">yash<span>.</span></Link>
        )}
        <nav aria-label="Primary" className="desktop-nav"><NavigationLinks onHome={onHome} /></nav>
        <MobileMenu onHome={onHome} />
        <noscript>
          <nav aria-label="Primary" className="static-mobile-nav"><NavigationLinks onHome={onHome} /></nav>
        </noscript>
      </Container>
    </header>
  );
}
