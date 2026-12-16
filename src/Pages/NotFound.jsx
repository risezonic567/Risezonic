import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-white px-6 py-24 text-center text-gray-900">
      <Helmet>
        <title>Page Not Found | Risezonic</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <h1 className="mb-6 text-3xl font-bold md:text-5xl">404 - Page Not Found</h1>
      <Link className="font-semibold text-primary underline" to="/">
        Go to Home
      </Link>
    </main>
  );
}
