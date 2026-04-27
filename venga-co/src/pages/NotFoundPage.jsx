import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="py-28">
      <div className="section-shell">
        <div className="surface-card mx-auto max-w-2xl p-10 text-center">
          <span className="eyebrow">Page not found</span>
          <h1 className="mt-5 text-4xl text-[#2C2C2C]">
            This page has moved, or the link is not available.
          </h1>
          <p className="mt-4 text-base leading-8 text-[#2C2C2C]/72">
            Head back to the home page or open the contact page to continue.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/" className="mono-button mono-button-dark">
              Go Home
            </Link>
            <Link to="/contact" className="mono-button mono-button-paper">
              Contact Venga Co.
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
