
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container text-center">

        {/* Brand */}
        <Link
          to="/"
          className="text-decoration-none text-light fw-bold fs-5"
        >
          Thread App
        </Link>

        <p className="text-secondary small mt-1 mb-3">
          Share your thoughts with the world.
        </p>

        {/* Social Media Links */}
        <div className="mb-3">
          <a href="#" className="text-light text-decoration-none mx-3">
            Instagram
          </a>

          <a href="#" className="text-light text-decoration-none mx-3">
            Facebook
          </a>

          <a href="#" className="text-light text-decoration-none mx-3">
            LinkedIn
          </a>
        </div>

        {/* Copyright */}
        <p className="text-secondary small mb-0">
          © 2026 Thread App. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
