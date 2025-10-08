export default function SocialProof() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <p className="text-lg font-medium text-gray-600 dark:text-gray-400 mb-8">Trusted by independent business owners and shop managers</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            {['PDF Support', 'M-Pesa Ready', 'AI Powered', 'Secure'].map((label) => (
              <div key={label} className="px-6 py-3 border border-gray-200 dark:border-gray-800 rounded-lg">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          {[
            {title: 'Instant', desc: 'Analysis in seconds, not hours'},
            {title: 'Private', desc: 'Your data stays yours, always'},
            {title: 'Simple', desc: 'No training or setup required'},
          ].map((item) => (
            <div key={item.title}>
              <div className="mb-2 text-3xl font-bold text-blue-600 dark:text-blue-400">{item.title}</div>
              <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
