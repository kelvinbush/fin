import Link from "next/link";

export default function FinalCta() {
  return (
    <section className="px-6 py-24 bg-blue-600 dark:bg-blue-700">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">Ready to turn chaos into clarity?</h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">Start analyzing your financial data instantly. No signup needed to try.</p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link href="/dashboard" className="rounded-lg bg-white px-8 py-4 text-lg font-semibold text-blue-600 shadow-lg hover:bg-gray-50 transition-colors">Try It Free Now</Link>
        </div>
        <p className="mt-6 text-sm text-blue-100">No credit card required • No signup to start • Your data is private</p>
      </div>
    </section>
  );
}
