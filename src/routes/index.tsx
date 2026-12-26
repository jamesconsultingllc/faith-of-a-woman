import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  bookImage,
  portraitImage,
  PurchaseButtons,
  ClosingSection,
  TextLink,
} from "../components/book-site";
import { pageHead } from "../lib/book-metadata";
export const Route = createFileRoute("/")({ head: () => pageHead(false), component: Index });
function Index() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="book-hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="gold-rule" aria-hidden="true" />
            <h1>
              Faith of
              <br />a <em>Woman</em>
            </h1>
            <p className="hero-subtitle">
              How One Woman’s Story
              <br />
              Can Help Transform Your Life
            </p>
            <p className="byline">by Christine James</p>
            <p className="hero-description">
              Connect to your Creator. Discover your purpose.
              <br className="desktop-break" /> Become the woman God created you to be.
            </p>
            <PurchaseButtons />
            <p className="amazon-note">Available on Amazon in Kindle & paperback</p>
          </div>
          <div className="hero-book">
            <div className="book-frame">
              <img
                src={bookImage}
                alt="Faith of a Woman: How One Woman’s Story Can Help Transform Your Life, by Christine James"
                width="625"
                height="1000"
                fetchPriority="high"
              />
            </div>
            <span className="book-caption">One woman’s story. A journey of transformation.</span>
          </div>
        </div>
      </section>
      <section className="learning-section">
        <div className="section-inner learning-inner">
          <div className="learning-heading">
            <span className="short-rule" aria-hidden="true" />
            <h2>
              Faith that grows.
              <br />
              Purpose that unfolds.
            </h2>
            <p>Reading this book, you will learn how to:</p>
          </div>
          <ol className="learning-list">
            {[
              "Connect to your Creator",
              "Discover the strengths of your design",
              "Develop your personal leadership",
              "Use your God-given gifts to help others",
            ].map((text, i) => (
              <li key={text}>
                <span className="list-number" aria-hidden="true">
                  0{i + 1}
                </span>
                <span>{text}</span>
                <ArrowRight size={20} aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="author-section">
        <div className="section-inner author-inner">
          <figure className="author-photo">
            <img
              src={portraitImage}
              alt="Rudy and Christine James smiling together"
              width="768"
              height="768"
              loading="lazy"
            />
            <figcaption>Christine and her husband, Rudy</figcaption>
          </figure>
          <div className="author-copy">
            <span className="short-rule" aria-hidden="true" />
            <h2>
              A woman of faith.
              <br />A heart for others.
            </h2>
            <p>
              Christine James wrote <em>Faith of a Woman</em> to help you discover your purpose and
              live the life God created for you.
            </p>
            <p>
              She is a senior pastor of Kings and Queens Deliverance Ministries in Arlington, Texas,
              where she serves alongside her husband, Rudy.
            </p>
            <TextLink about />
          </div>
        </div>
      </section>
      <ClosingSection />
    </main>
  );
}
