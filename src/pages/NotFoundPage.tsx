import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
    <h1 className="text-2xl font-semibold text-slate-100">Page not found</h1>
    <p className="text-sm text-slate-400">The page you're looking for doesn't exist.</p>
    <Link
      to="/dashboard"
      className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-500"
    >
      Go to Dashboard
    </Link>
  </div>
);

export default NotFoundPage;
