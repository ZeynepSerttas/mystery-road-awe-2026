import { Link } from "react-router";

function NotFoundPage() {
  return (
    <section className="view active">
      <h2>Page not found</h2>
      <p>There is no page at this address.</p>
      <p>
        <Link to="/dashboard">Back to the dashboard</Link>
      </p>
    </section>
  );
}

export default NotFoundPage;
