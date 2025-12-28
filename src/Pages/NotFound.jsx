import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import notFoundImg from "../assets/imgs/notfound.svg";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-xl text-center">
        {/* IMAGE */}
        <img
          src={notFoundImg}
          alt="Page not found"
          className="mx-auto mb-6 w-64 md:w-72"
        />

        {/* TITLE */}
        <h2 className="text-2xl md:text-3xl font-semibold mb-2">
          This page took an insurance break 🫣
        </h2>

        {/* DESCRIPTION */}
        <p className="text-textSecondary mb-8">
          Looks like the page you’re searching for isn’t covered under this
          policy. Let’s safely take you home.
        </p>

        {/* CTA */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg
                     bg-primary text-textInverted font-medium
                     hover:bg-primaryDark transition"
        >
          <FaArrowLeft />
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
