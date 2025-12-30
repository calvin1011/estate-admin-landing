export default function Solution() {
  return (
    <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <h2 className="heading-lg mb-6">
              We Do It All For You
            </h2>

            <p className="text-xl mb-8 text-blue-100">
              Full-service estate administration. You provide the information once in a single call,
              then we handle everything else while you focus on what matters—your family.
            </p>

            <div className="space-y-4">
              {[
                "Contact every bank, credit card, and financial institution",
                "Notify all government agencies (Social Security, IRS, DMV, Medicare)",
                "Cancel utilities, subscriptions, and recurring services",
                "File all required paperwork and death notifications",
                "Follow up with every institution until accounts are closed",
                "Provide weekly status updates so you're never in the dark"
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-blue-50">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Stats/Visual */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-4xl font-bold mb-2">30-90</div>
              <div className="text-blue-100">Days to complete</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-4xl font-bold mb-2">70+</div>
              <div className="text-blue-100">Institutions handled</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Hours saved</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-blue-100">Peace of mind</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}