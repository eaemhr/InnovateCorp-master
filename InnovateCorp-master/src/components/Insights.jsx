export default function Insights() {
  const items = [
    {
      title: "Digital Transformation Trends 2024",
      desc: "Discover the key technologies and strategies driving digital transformation across industries.",
      img: "/insight-1.png",
    },
    {
      title: "AI-Powered Business Solutions",
      desc: "How artificial intelligence is revolutionizing business operations and decision-making processes.",
      img: "/insight-2.png",
    },
    {
      title: "Sustainable Growth Strategies",
      desc: "Building resilient businesses through sustainable practices and responsible innovation.",
      img: "/insight-3.png",
    },
  ];

  return (
    <div id="insights" className="w-full flex flex-col items-center py-20 px-6 bg-white">
      {/* Heading */}
      <h2 className="text-4xl font-semibold text-gray-900 mb-3">
        Industry Insights
      </h2>
      <p className="text-lg text-gray-500 mb-12">
        Stay ahead with the latest trends and market analysis
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl w-full">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] overflow-hidden transition-all duration-300 hover:shadow-xl"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-56 object-cover"
            />

            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 mb-4 leading-relaxed">{item.desc}</p>

              <a
                href="#"
                className="text-blue-600 font-semibold inline-flex items-center hover:underline"
              >
                Read More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
