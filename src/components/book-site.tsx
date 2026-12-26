import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import bookImage from "../assets/book-cover.jpg";
import portraitImage from "../assets/christine-rudy.webp";

export { bookImage, portraitImage };
export const churchUrl = "https://www.kqdm.org";
export function NewTabHint() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}
export function PurchaseButtons() {
  return (
    <div className="purchase-buttons">
      <a
        className="button button-gold"
        href="https://www.amazon.com/dp/B0B62RVTNM"
        target="_blank"
        rel="noopener noreferrer"
      >
        <BookOpen size={18} aria-hidden="true" />
        Buy the Kindle edition
        <NewTabHint />
        <ArrowUpRight size={17} aria-hidden="true" />
      </a>
      <a
        className="button button-outline"
        href="https://www.amazon.com/dp/B0DLSYP8YQ"
        target="_blank"
        rel="noopener noreferrer"
      >
        Buy the paperback
        <NewTabHint />
        <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </div>
  );
}
export function SiteHeader() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="wordmark">
            Faith of a Woman<span>Christine James</span>
          </Link>
          <nav aria-label="Main navigation">
            <Link to="/" activeProps={{ className: "nav-active" }} activeOptions={{ exact: true }}>
              The Book
            </Link>
            <Link to="/about" activeProps={{ className: "nav-active" }}>
              About Christine
            </Link>
            <a
              className="header-buy"
              href="https://www.amazon.com/dp/B0DLSYP8YQ"
              target="_blank"
              rel="noopener noreferrer"
            >
              Buy on Amazon
              <NewTabHint />
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          Faith of a Woman<span>A book by Christine James</span>
        </div>
        <nav aria-label="Footer navigation">
          <Link to="/">The Book</Link>
          <Link to="/about">About Christine</Link>
          <a href={churchUrl} target="_blank" rel="noopener noreferrer">
            Visit the ministry
            <NewTabHint />
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Christine James</span>
        <span>Faith. Purpose. Transformation.</span>
      </div>
    </footer>
  );
}
export function ClosingSection() {
  return (
    <section className="closing-section">
      <div className="closing-inner">
        <img
          src={bookImage}
          alt="Faith of a Woman book cover by Christine James"
          loading="lazy"
          width="625"
          height="1000"
        />
        <div>
          <h2>
            Your next chapter
            <br />
            begins with faith.
          </h2>
          <p>Discover your purpose and live the life God created for you.</p>
          <PurchaseButtons />
          <p className="edition-details">Kindle edition · 116 pages · Published July 2022</p>
        </div>
      </div>
    </section>
  );
}
export function TextLink({ about = false }: { about?: boolean }) {
  return about ? (
    <Link className="text-link" to="/about">
      Get to know Christine
      <ArrowRight size={19} aria-hidden="true" />
    </Link>
  ) : (
    <a className="text-link" href={churchUrl} target="_blank" rel="noopener noreferrer">
      Visit Kings and Queens Deliverance Ministries
      <NewTabHint />
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}
