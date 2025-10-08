export default function Demo() {
  return (
    <section className="px-6 py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-950">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">See it in action</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">From chaos to clarity in seconds</p>
        </div>
        <div className="relative rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-12 min-h-[400px] flex items-center justify-center">
          <div className="text-center">
            <div className="mb-4 text-gray-400">
              <svg className="h-16 w-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <p className="text-gray-500 dark:text-gray-400 font-medium">Interactive demo / screenshot goes here</p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">Show before/after visualization or live analysis mockup</p>
          </div>
        </div>
      </div>
    </section>
  );
}
