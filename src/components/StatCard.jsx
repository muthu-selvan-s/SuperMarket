function StatCard({ title, value, change, icon: Icon, color }) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm transition hover:shadow-md">
      {/* Top Section */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">
          {title}
        </p>

        <div className={`rounded-lg p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>

      {/* Value */}
      <h2 className="mt-4 text-2xl font-bold text-gray-900">
        {value}
      </h2>

      {/* Growth */}
      <p className="mt-2 text-sm text-green-600">
        {change}
      </p>
    </div>
  );
}

export default StatCard;