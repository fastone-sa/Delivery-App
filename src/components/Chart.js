import React from 'react';
import { Utils } from '../utils';

// Component: Chart with enhanced design
const Chart = ({ data, title, color = "blue" }) => {
  const colors = {
    blue: "stroke-blue-500",
    green: "stroke-green-500",
    purple: "stroke-purple-500",
    orange: "stroke-orange-500",
    red: "stroke-red-500",
    pink: "stroke-pink-500"
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800">
      <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">{title}</h3>
      <div className="h-64 flex items-end justify-between space-x-2">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center flex-1">
            <div
              className={`w-full ${colors[color]} bg-opacity-20 rounded-t-lg transition-all duration-500 hover:opacity-80`}
              style={{
                height: `${(item.y / Math.max(...data.map(d => d.y))) * 200}px`,
                backgroundColor: colors[color].replace('stroke', 'bg').replace('-500', '-100')
              }}
            ></div>
            <span className="text-xs mt-2 text-gray-500 dark:text-gray-400">
              {item.x instanceof Date ? item.x.toLocaleDateString() : item.x}
            </span>
            <span className="text-xs font-medium text-gray-800 dark:text-white">
              {typeof item.y === 'number' ? Utils.formatCurrency(item.y) : item.y}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chart;
