export default function Pricing() {
  return (
    <section id="pricing" className="bg-white">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            No hourly billing, no surprise fees. One flat rate for complete peace of mind.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-primary-50 to-white rounded-2xl shadow-2xl border-2 border-primary-200 overflow-hidden">
            <div className="bg-primary-600 text-white text-center py-6">
              <p className="text-sm uppercase tracking-wide font-semibold mb-2">Complete Service</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-5xl font-bold">$2,500</span>
                <span className="text-primary-100">flat fee</span>
              </div>
            </div>

            <div className="p-8 md:p-12">
              <h3 className="text-2xl font-bold mb-6 text-center">Everything Included:</h3>

              <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 mb-8">
                {[
                  "Notify all financial institutions",
                  "Contact government agencies (SSA, IRS, DMV)",
                  "Cancel utilities and subscriptions",
                  "File all required paperwork",
                  "Obtain death certificates if needed",
                  "Close all accounts and policies",
                  "Handle up to 70+ institutions",
                  "Weekly status updates",
                  "Complete within 30-90 days",
                  "Final comprehensive report",
                  "Phone & email support",
                  "No hidden fees or surprises"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border-l-4 border-primary-600 p-6 rounded mb-8">
                <p className="text-gray-700">
                  <strong className="text-primary-900">Payment terms:</strong> 50% ($1,250) to begin, remaining 50% upon completion.
                  We don't start work until you're ready.
                </p>
              </div>

              <div className="text-center">
                <a href="#booking" className="btn-primary">
                  Book Free Consultation
                </a>
                <p className="text-sm text-gray-500 mt-4">No obligation. We're here to help.</p>
              </div>
            </div>
          </div>

          {/* Value comparison */}
          <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="text-3xl font-bold text-gray-400 mb-2">$50-150/hr</div>
              <div className="text-sm text-gray-600">Estate attorney rates</div>
              <div className="text-xs text-gray-500 mt-2">(Only handles legal, not admin)</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="text-3xl font-bold text-gray-400 mb-2">500+ hrs</div>
              <div className="text-sm text-gray-600">Your time if you do it yourself</div>
              <div className="text-xs text-gray-500 mt-2">(Worth $10,000+ in lost time)</div>
            </div>
            <div className="bg-primary-100 rounded-lg p-6 border-2 border-primary-400">
              <div className="text-3xl font-bold text-primary-900 mb-2">$2,500</div>
              <div className="text-sm text-primary-900 font-semibold">Our flat rate</div>
              <div className="text-xs text-primary-700 mt-2">(Complete peace of mind)</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}