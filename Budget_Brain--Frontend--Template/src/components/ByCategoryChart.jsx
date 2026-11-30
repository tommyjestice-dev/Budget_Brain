import React from "react";

export default function ByCategoryChart({ chartData }) {
  const safe = Array.isArray(chartData) ? chartData : [];
  const data = safe.map((d, i) => ({
    category: d.category ?? d.name ?? `Cat ${i + 1}`,
    total: Number(d.total ?? d.amount ?? d.value) || 0,
  }));

  if (!data.length) {
    return (
      <div className="w-full h-72 flex items-center justify-center text-gray-400">
        No category data to display.
      </div>
    );
  }

  const colors = ["bg-purple-500", "bg-cyan-400", "bg-red-500", "bg-green-500"];
  const maxTotal = Math.max(...data.map((d) => d.total), 1); // Avoid division by zero

  return (
    <div className="w-full h-72 flex flex-col justify-around p-4 bg-gray-900 rounded-lg">
      <h3 className="text-sm font-medium text-gray-400 mb-2">Expenses by Category</h3>
      <div className="space-y-4">
        {data.map((item, index) => {
          const percentage = Math.round((item.total / maxTotal) * 100);
          const barColor = colors[index % colors.length];

          return (
            <div key={item.category} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-gray-200 font-medium">{item.category}</span>
                <span className="text-gray-300 font-bold">${item.total.toFixed(2)}</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                  style={{ width: `${Math.max(percentage, 4)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}