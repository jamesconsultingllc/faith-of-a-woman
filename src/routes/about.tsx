import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { portraitImage, ClosingSection, NewTabHint, TextLink } from "../components/book-site";
import { pageHead } from "../lib/book-metadata";
export const Route = createFileRoute("/about")({ head: () => pageHead(true), component: About });
function About() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="about-hero">
        <div className="section-inner about-hero-inner">
          <div>
            <span className="short-rule" aria-hidden="true" />
            <h1>
              Meet
              <br />
              <em>Christine James</em>
            </h1>
            <p className="about-intro">
              Pastor, founder of Kings and Queens Deliverance Ministries, and author of{" "}
              <em>Faith of a Woman</em>.
            </p>
            <p>A life of faith. A calling to serve.</p>
          </div>
          <figure className="about-photo">
            <img
              src={portraitImage}
              alt="Christine James with her husband and fellow senior pastor, Rudy"
              width="641"
              height="800"
              fetchPriority="high"
            />
            <figcaption>Christine and Rudy James</figcaption>
          </figure>
        </div>
      </section>
      <section className="calling-section section-inner">
        <div>
          <h2>Answering the call</h2>
          <p>
            Together with Rudy, Christine accepted the call on her life to a ministry of
            deliverance. They serve as the senior pastors of Kings and Queens Deliverance Ministries
            in Arlington, Texas.
          </p>
          <p>
            When <em>Faith of a Woman</em> was published in 2022, they had been in pastoral ministry
            for fourteen years.
          </p>
        </div>
        <div>
          <h2>Five Ladies of Grace</h2>
          <p>
            Christine founded Five Ladies of Grace, a group of women who come together to host
            women’s and prophetic conferences.
          </p>
          <p>Her calling to serve others carries through her ministry and her writing.</p>
        </div>
      </section>
      <section className="worship-section">
        <div className="section-inner worship-inner">
          <div>
            <span className="short-rule" aria-hidden="true" />
            <h2>
              Worship with us
              <br />
              in Arlington, Texas
            </h2>
            <p>Kings and Queens Deliverance Ministries</p>
            <p>
              The ministry’s mission is to transform believers, equip workers, win the lost, and
              develop leaders.
            </p>
            <TextLink />
          </div>
          <dl className="service-times">
            <div>
              <dt>Sunday</dt>
              <dd>9:00 AM</dd>
            </div>
            <div>
              <dt>Tuesday morning prayer</dt>
              <dd>6:00 AM</dd>
            </div>
            <div>
              <dt>Wednesday</dt>
              <dd>7:00 PM</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="other-book section-inner">
        <div>
          <span className="short-rule" aria-hidden="true" />
          <h2>Also by Christine</h2>
        </div>
        <div>
          <h3>The Touch of the Master’s Hand</h3>
          <p className="other-subtitle">Mending the Broken Pieces</p>
          <a
            className="text-link"
            href="https://www.amazon.com/dp/B0DM2Q8R1W"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore the book on Amazon
            <NewTabHint />
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
      <ClosingSection />
    </main>
  );
}
