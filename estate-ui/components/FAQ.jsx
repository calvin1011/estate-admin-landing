'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How long does the entire process take?",
      answer: "Most estates are completed within 30-90 days, depending on complexity and how quickly institutions respond. We handle all follow-ups and keep everything moving forward."
    },
    {
      question: "What if we don't know all the accounts?",
      answer: "That's common and completely normal. We help you discover accounts by reviewing mail, bank statements, credit reports, and other records. We're experienced at uncovering accounts you might not know about."
    },
    {
      question: "Do you work with our estate attorney?",
      answer: "Absolutely. We handle the administrative work while your attorney handles the legal aspects like probate. We're complementary services, not competitors. Many attorneys actually refer families to us."
    },
    {
      question: "What information do you need to get started?",
      answer: "Basic information about the deceased (name, DOB, SSN, address), a death certificate (we can help obtain this), and any known account information. We'll walk you through everything on our intake call."
    },
    {
      question: "Is this service only for large estates?",
      answer: "Not at all. Whether there are 10 accounts or 100, the process is equally overwhelming. We've helped families with estates ranging from simple to very complex."
    },
    {
      question: "What if an institution won't work with you?",
      answer: "We have authorization letters signed by the executor/family that legally allow us to act on your behalf. In rare cases where an institution requires the executor directly, we guide you through exactly what to do and say."
    },
    {
      question: "Do you handle probate?",
      answer: "We don't provide legal services, but we coordinate with your attorney and handle all the administrative tasks. We focus on notifications, account closures, and paperwork—not legal proceedings."
    },
    {
      question: "What happens if we need to cancel or pause?",
      answer: "Life happens. If you need to pause, we'll document where we are and pick up when you're ready. If you cancel, you only pay for work completed up to that point."
    }
  ];

  return (
    <section className="bg-gray-50">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about our service
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-lg pr-8">{faq.question}</span>
                  <svg
                    className={`w-6 h-6 text-primary-600 flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600 mb-6">Still have questions?</p>
            <a href="#booking" className="btn-primary">
              Schedule a Free Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}