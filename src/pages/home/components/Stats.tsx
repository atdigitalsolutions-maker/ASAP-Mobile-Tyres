const stats = [
  { value: "15k+", label: "Tyres Fitted", icon: "ri-trophy-line" },
  { value: "4.9 - ", label: "Customer Rating", icon: "ri-star-smile-line" },
  { value: "2hr", label: "Avg. Response Time", icon: "ri-timer-flash-line" },
  { value: "10yr", label: "Years Experience", icon: "ri-award-line" },
];

export default function Stats() {
  return (
    <section className="w-full bg-gray-950 py-14">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center text-center gap-2">
            <div className="w-10 h-10 flex items-center justify-center">
              <i className={`${stat.icon} text-red-500 text-2xl`}></i>
            </div>
            <span className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              {stat.value}
            </span>
            <span className="text-gray-400 text-sm font-medium">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
