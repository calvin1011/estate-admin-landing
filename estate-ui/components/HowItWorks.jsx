export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Free Consultation Call",
      description: "We have a 60-minute intake conversation to understand your situation and gather essential information about accounts, assets, and institutions.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      )
    },
    {
      number: "2",
      title: "We Handle Everything",
      description: "Our team contacts every institution, files all paperwork, obtains death certificates, and manages all follow-ups. You don't lift a finger.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      number: "3",
      title: "Complete & Organized",
      description: "Receive weekly status updates and a final comprehensive report once all accounts are closed and paperwork is filed. Typically 30-90 days.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    }
  ];

  return (
    <section id="how-it-works" className="bg-gray-50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="heading-lg mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Simple, straightforward process. No surprises, no hidden fees.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step number circle - positioned above card */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg">
                  {step.number}
                </div>
              </div>

              {/* Card */}
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow h-full">
                <div className="flex justify-center text-blue-600 mb-4">
                  {step.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4 text-center">{step.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Connecting line between steps - hidden on mobile */}
        <div className="hidden md:block relative -mt-96 mb-80">
          <div className="absolute top-8 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200"
               style={{ width: 'calc(100% - 16rem)', left: '8rem' }} />
        </div>

        <div className="mt-16 text-center">
          <a href="#booking" className="btn-primary">
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
}