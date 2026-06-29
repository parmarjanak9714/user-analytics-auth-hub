import React from 'react';

const StatsCard = ({
  title,
  count,
  icon,
  onClick,
  isActive,
  activeClass,
}) => {
  return (
    <div
      onClick={onClick}
      className={`p-6 rounded-2xl shadow-sm border flex items-center justify-between cursor-pointer transition-all duration-200 active:scale-95 ${
        isActive
          ? activeClass
          : 'bg-white border-slate-200 hover:border-blue-400'
      }`}
    >
      <div>
        <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
          {title}
        </p>

        <h3 className="text-3xl font-bold text-slate-800 mt-1">
          {count}
        </h3>
      </div>

      <div className="p-3 rounded-2xl text-2xl">
        {icon}
      </div>
    </div>
  );
};

export default StatsCard;