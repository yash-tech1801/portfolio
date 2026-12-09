import { Container } from "./container";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-bar">
          <p>© {new Date().getUTCFullYear()} Yash Vardhan Trivedi</p>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
        <div className="footer-wordmark" aria-hidden="true"><span data-footer-wordmark>YASH<span>.</span></span></div>
      </Container>
    </footer>
  );
}
