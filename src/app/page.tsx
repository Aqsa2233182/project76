export default function Home() {
  return (
    <section>

      {/* Hero Section */}
      <div id="home" className="relative bg-blue-700 text-white">
        <img
          src="malik.jpg"
          alt="Corporate Hero"
          className="w-normal h-96 object-cover brightness-100"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg border-4 border-white p-4 rounded-lg">
            AQSA MALIK
          </h1>
          <p className="text-xl md:text-2xl mb-6 drop-shadow-md">
            Professional Corporate Solutions & Services
          </p>
          <div className="space-y-2">
            <p className="font-semibold text-lg">📞 03472655194</p>
            <p className="font-semibold text-lg">✉️ aq2655194@gmail.com</p>
          </div>
          <button className="mt-6 bg-gradient-to-r from-yellow-400 via-red-500 to-purple-500 text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500">
            Get Started
          </button>
        </div>
      </div>

      {/* About Section */}
      <div id="about" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold mb-6 border-b-4 border-blue-500 inline-block p-2">
          About Me
        </h2>
        <p className="text-gray-700 text-lg md:text-xl">
          I am AQSA MALIK, a professional dedicated to delivering high-quality corporate solutions, consultancy, and innovative business strategies. My mission is to empower companies to achieve growth and efficiency through technology and smart planning.
        </p>
      </div>

      {/* Services Section */}
      <div id="services" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold mb-10 border-b-4 border-green-500 inline-block p-2">
          Our Services
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Business Consulting", desc: "Strategic planning and professional business advice.", color: "border-blue-500" },
            { title: "Tech Solutions", desc: "Customized IT solutions for corporate efficiency.", color: "border-purple-500" },
            { title: "Market Analysis", desc: "Detailed analysis and market research to drive growth.", color: "border-green-500" },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 border-2 ${item.color} bg-white`}
            >
              <h3 className="text-2xl font-bold mb-2 text-gray-800">{item.title}</h3>
              <p className="text-gray-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold mb-6 border-b-4 border-red-500 inline-block p-2">
          Contact
        </h2>
        <p className="text-gray-700 mb-6">
          Get in touch for corporate collaborations, consultancy, or service inquiries.
        </p>
        <button className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500">
          Contact Me
        </button>
      </div>

    </section>
  );
}
