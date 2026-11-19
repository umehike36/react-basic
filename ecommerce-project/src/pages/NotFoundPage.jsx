import NotFoundImg from "../assets/images/not-found.png";

import "./NotFoundPage.css";

export function NotFoundPage() {
  return (
    <>
      <title>Not Found</title>
      <link rel="icon" type="image/svg+xml" href="error-favicon.png" />

      <div className="notFound-page">
        <div className="notFound-container">
          <div className="notFound-image">
            <img
              className="notFound-img"
              src={NotFoundImg}
              alt="404"
              width={300}
              height={300}
            />
          </div>
          <h2 className="notFound-subheading">Something went wrong..</h2>
          <p className="notFound-info">
            Looks like you've stumbled onto a page that doesn't exist. It might
            have been moved, renamed, or deleted—or maybe there's a small typo
            in the web address.
          </p>
          <a href="/">
            <button className="notFound-btn">Retry</button>
          </a>
        </div>
      </div>
    </>
  );
}
