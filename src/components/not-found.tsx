import { Link } from '../router.tsx';

function NotFound() {
  return (
    <section className="container-x py-32 sm:py-44">
      <p className="label">
        <span className="text-accent">404</span> / not found
      </p>
      <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-lg text-mute">
        The link may be outdated, or the project page has not been published
        yet.
      </p>
      <div className="mt-8 flex gap-3">
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
        <Link to="/projects" className="btn btn-ghost">
          Browse projects
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
