import { Link, useLocation } from "react-router-dom";

export default function AdminModulePlaceholder() {
  const { pathname } = useLocation();
  const title = pathname
    .split("/")
    .filter(Boolean)
    .at(-1)
    .replaceAll("-", " ");

  return (
    <main className="admin-module-placeholder">
      <p className="admin-module-eyebrow">ADMINISTRATION</p>
      <h1>{title.replace(/\b\w/g, (letter) => letter.toUpperCase())}</h1>
      <p>This admin page has not been added yet.</p>
      <Link to="/admin">Return to admin dashboard</Link>
    </main>
  );
}
