import BookingEmbed from './BookingEmbed';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-primary-50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />

      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Content */}
          <div className="text-center lg:text-left">
            <h1 className="heading-xl text-balance mb-6">
              We Handle All The Paperwork After A Death
            </h1>

            <p className="text-xl sm:text-2xl text-gray-600 mb-8 text-balance">
              70+ institutions notified. Accounts closed. Forms filed.
              <span className="text-primary-600 font-semibold"> Done in 30 days.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a href="#booking" className="btn-primary">
                Book Free Consultation
              </a>
              <a href="#how-it-works" className="btn-secondary">
                Learn How It Works
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>No upfront payment</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Flat-rate pricing</span>
              </div>
            </div>
          </div>

          {/* Right column - Image or illustration */}
          <div className="relative hidden lg:block">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 shadow-2xl flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-6xl mb-4">📋</div>
                <p className="text-lg text-primary-900 font-semibold">We handle the complexity</p>
                <p className="text-primary-700 mt-2">So you can focus on what matters</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}