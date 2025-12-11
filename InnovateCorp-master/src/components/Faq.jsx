import React, { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // default: first item open

  const faqs = [
    {
      question: "What services does your company provide?",
      answer:
        "We provide comprehensive business solutions including consulting, digital transformation, and strategic planning to help companies achieve their growth objectives.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary based on scope and complexity. Most projects range from 3–6 months, with smaller initiatives completed in 4–8 weeks.",
    },
    {
      question: "Do you offer ongoing support after project completion?",
      answer:
        "Yes, we provide comprehensive post-project support including maintenance, updates, and ongoing consultation to ensure continued success.",
    },
    {
      question: "What industries do you specialize in?",
      answer:
        "We work across multiple industries including technology, healthcare, finance, retail, and manufacturing, bringing specialized expertise to each sector.",
    },
    {
      question: "How do you ensure project quality and success?",
      answer:
        "We follow proven methodologies, conduct regular reviews, maintain clear communication, and use industry best practices to deliver exceptional results.",
    },
  ];

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-600 text-center mt-2">
          Get answers to common questions about our services
        </p>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl border shadow-sm overflow-hidden"
            >
              <button
                className="w-full flex justify-between items-center p-5 text-left font-medium text-gray-900"
                onClick={() => toggle(index)}
              >
                {faq.question}

                <span
                  className={`transform transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              {/* Answer */}
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  openIndex === index ? "max-h-40 p-5 pt-0" : "max-h-0"
                }`}
              >
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
