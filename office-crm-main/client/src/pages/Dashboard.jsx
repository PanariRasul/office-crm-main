function Dashboard() {
  const stats = [
    { title: "Total Expenses", value: "$2,350", color: "bg-blue-500" },
    { title: "Pending Bills", value: "5", color: "bg-red-500" },
    { title: "Vendors", value: "12", color: "bg-green-500" },
    { title: "Inventory Items", value: "45", color: "bg-yellow-500" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className={`p-6 rounded-xl text-white shadow ${stat.color}`}
          >
            <h3 className="text-lg">{stat.title}</h3>
            <p className="text-2xl font-bold mt-2">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
