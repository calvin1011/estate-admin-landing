'use client';

import { useEffect } from 'react';

export default function BookingEmbed() {
  useEffect(() => {
    // Load Calendly script
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <section id="booking" className="bg-white">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">Book Your Free Consultation</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Let&#39;s talk about your situation and how we can help. No pressure, no obligation.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {/* Calendly inline widget */}
          <div 
            className="calendly-inline-widget" 
            data-url="https://calendly.com/caltech026/30min?hide_event_type_details=1&hide_gdpr_banner=1"
            style={{ minWidth: '320px', height: '700px' }}
          />
          
          {/* Fallback contact options */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-6">
              Or contact us directly:
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+1234567890" className="btn-primary">
                📞 Call Us: (903) 634-7794
              </a>
              <a href="mailto:caltech026@gmail.com" className="btn-secondary">
                ✉️ Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}