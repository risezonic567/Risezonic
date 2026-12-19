import { Outlet, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Canonical() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.toLowerCase().replace(/\/+$/, "");
  const canonicalUrl = `https://www.risezonic.com${normalizedPath || "/"}`;

  return (
    <Helmet>
      <link rel="canonical" href={canonicalUrl} />
    </Helmet>
  );
}

export function CanonicalRoute() {
  return (
    <>
      <Canonical />
      <Outlet />
    </>
  );
}
