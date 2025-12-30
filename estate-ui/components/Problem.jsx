export default function Problem() {
  const painPoints = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: "70+ Institutions to Notify",
      description: "Banks, credit cards, utilities, government agencies, insurance companies, subscriptions—each with different requirements and forms."
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: "Confusing Forms & Procedures",
      description: "Death certificates, authorization letters, notarized documents, specific forms for each institution—all while navigating grief."
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "500+ Hours of Work",
      description: "Months spent on hold, tracking down account information, following up, and dealing with bureaucracy during the hardest time."
    }
  ];

  return (
    <section className="bg-white">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="heading-lg mb-4">
            After a funeral, families face months of overwhelming bureaucracy
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Most people don't realize the administrative nightmare that follows a loss
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {painPoints.map((point, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-100 text-red-600 mb-6">
                {point.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{point.title}</h3>
              <p className="text-gray-600 text-lg">{point.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-gray-50 rounded-2xl border-2 border-gray-200">
          <p className="text-center text-xl text-gray-700 italic">
            "I had no idea where to start. I spent 6 months just trying to figure out what accounts my mom even had,
            then another 6 months closing them all. It was exhausting."
          </p>
          <p className="text-center text-gray-500 mt-4">— Actual family experience</p>
        </div>
      </div>
    </section>
  );
}