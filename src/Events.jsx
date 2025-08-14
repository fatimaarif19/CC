export default function Events() {
  const events = [
    { title: "WEB DEV WORKSHOP", date: "22nd January, 2024", img: "./one.webp" },
    { title: "WEB DEV WORKSHOP", date: "22nd January, 2024", img: "./two.jpeg" },
    { title: "WEB DEV WORKSHOP", date: "22nd January, 2024", img: "./three.jpg" },
    { title: "WEB DEV WORKSHOP", date: "22nd January, 2024", img: "./four.jpeg" },
    { title: "WEB DEV WORKSHOP", date: "22nd January, 2024", img: "./one.webp" },
    { title: "WEB DEV WORKSHOP", date: "22nd January, 2024", img: "./two.jpeg" },
    { title: "WEB DEV WORKSHOP", date: "22nd January, 2024", img: "./three.jpg" },
    { title: "WEB DEV WORKSHOP", date: "22nd January, 2024", img: "./four.jpeg" },
  ];

  return (
    <div className="bg-gray-900 max-h-screen flex flex-col items-center px-6 py-20">
      {/* Heading */}
      <h1 className="text-4xl font-extrabold text-[#c1ff72] mt-0 mb-4 drop-shadow-lg neon-glow">
        EVENTS
      </h1>

      {/* Event Grid */}
      <div className="grid grid-cols-4 gap-12">
        {events.map((event, index) => (
          <div key={index} className="flex flex-col items-center">
            <img
              src={event.img}
              alt={event.title}
              className="w-48 h-32 object-cover rounded-lg border-2 border-[#c1ff72]"
            />
            <h2 className="mt-2 text-white font-bold text-center">{event.title}</h2>
            <p className="text-gray-300 text-sm italic">{event.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
