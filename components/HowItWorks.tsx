export default function HowItWorks() {
  return (
    <section className="px-6 py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">How it works</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">Three simple steps. No complexity.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div className="relative">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-2xl font-bold">1</div>
              <h3 className="text-xl font-semibold mb-3">Paste your text</h3>
              <p className="text-gray-600 dark:text-gray-400">Drop in your invoice, statement, or transaction data. Any format works.</p>
            </div>
          </div>
          <div className="relative">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-2xl font-bold">2</div>
              <h3 className="text-xl font-semibold mb-3">AI analyzes it</h3>
              <p className="text-gray-600 dark:text-gray-400">Our AI reads and extracts transactions, categories, and patterns instantly.</p>
            </div>
          </div>
          <div className="relative">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-2xl font-bold">3</div>
              <h3 className="text-xl font-semibold mb-3">Get instant insights</h3>
              <p className="text-gray-600 dark:text-gray-400">View your income, expenses, and net totals in a clean dashboard.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
