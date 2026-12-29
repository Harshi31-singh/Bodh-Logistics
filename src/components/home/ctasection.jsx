
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="bg-[#101D38] py-16 sm:py-20">
      <div className="container-bodh mx-auto px-5">
        <div className="relative overflow-hidden rounded-3xl bg-[#172B50] px-7 py-12 sm:px-12">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
              Your India connection starts here
            </p>

            <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              Ready to buy, source or ship from India?
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">
              Tell us what you need. Our team will help you understand
              the process and prepare a quotation for your request.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/get-quote"
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" />
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
