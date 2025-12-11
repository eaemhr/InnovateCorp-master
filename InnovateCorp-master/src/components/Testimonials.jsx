import React from "react";

const testimonials = [
  {
    name: "Sarah Johnson",
    company: "Tech Innovations Inc",
    text: `"Working with this team transformed our business operations. Their expertise and dedication delivered results beyond our expectations."`,
  },
  {
    name: "Michael Chen",
    company: "Global Solutions Ltd",
    text: `"The strategic insights and implementation support we received were invaluable. Our revenue increased by 40% within six months."`,
  },
  {
    name: "Emily Rodriguez",
    company: "Future Enterprises",
    text: `"Professional, reliable, and results-driven. They understood our challenges and provided solutions that actually work."`,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          What Our Clients Say
        </h2>
        <p className="text-gray-600 mt-2">Trusted by businesses worldwide</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md border"
            >
              <div className="flex text-yellow-400 text-xl mb-3 justify-center">
                {"★★★★★"}
              </div>
              <p className="text-gray-700 italic">{t.text}</p>

              <div className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                  {t.name.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-gray-500 text-sm">{t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
