import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import FocusMark from "../components/ui/FocusMark";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20">
      <div className="container-page text-center flex flex-col items-center gap-6">
        <FocusMark size={60} animated />
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-primary-950">Out of focus</h1>
        <p className="text-ink-soft/65 max-w-sm">
          We couldn't find the page you're looking for. Let's get you back to clarity.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium text-sm bg-primary-500 text-paper hover:bg-primary-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
