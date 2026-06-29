import React, { useState } from 'react';
import { AreaChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const UserChart = ({ users = [] }) => {
  const [filterType, setFilterType] = useState('lastweek'); // Default 'Last 7 Days'

  const monthsName = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const daysName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const today = new Date();
  const todayStr = today.toLocaleDateString('en-CA');
  
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  const yesterdayStr = yesterday.toLocaleDateString('en-CA');

  // --- ડેટા પ્રોસેસિંગ લોજિક ---
  let chartData = [];

  if (filterType === 'today') {
    const regCount = users.filter(u => String(u.registerAt) === todayStr).length;
    const logCount = users.filter(u => String(u.lastLoginAt) === todayStr).length;
    chartData = [{
      name: 'Today',
      Registrations: regCount,
      Logins: logCount,
      displayDate: today.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })
    }];
  } else if (filterType === 'yesterday') {
    const regCount = users.filter(u => String(u.registerAt) === yesterdayStr).length;
    const logCount = users.filter(u => String(u.lastLoginAt) === yesterdayStr).length;
    chartData = [{
      name: 'Yesterday',
      Registrations: regCount,
      Logins: logCount,
      displayDate: yesterday.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })
    }];
  } else if (filterType === 'lastweek') {
    // છેલ્લા ૭ દિવસના વાર
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dStr = d.toLocaleDateString('en-CA');
      
      const regCount = users.filter(u => String(u.registerAt) === dStr).length;
      const logCount = users.filter(u => String(u.lastLoginAt) === dStr).length;

      chartData.push({
        name: daysName[d.getDay()],
        Registrations: regCount,
        Logins: logCount,
        displayDate: d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
      });
    }
  } else {
    // આખા વર્ષના મહિના
    chartData = monthsName.map((month, index) => {
      const monthNum = index + 1;
      const regCount = users.filter(u => u.registerAt && parseInt(String(u.registerAt).split('-')[1], 10) === monthNum).length;
      const logCount = users.filter(u => u.lastLoginAt && parseInt(String(u.lastLoginAt).split('-')[1], 10) === monthNum).length;

      return {
        name: month,
        Registrations: regCount,
        Logins: logCount,
        displayDate: `${month} ${today.getFullYear()}`
      };
    });
  }

  // --- અલ્ટ્રા મોર્ડન વ્હાઇટ પોપઅપ ---
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length > 0) {
      const item = payload[0].payload;
      return (
        <div className="bg-slate-950 text-slate-200 p-3.5 rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.25)] border border-slate-800 text-xs min-w-[210px] space-y-3">
          <p className="font-semibold text-slate-400 border-b border-slate-800/80 pb-2 flex items-center gap-1.5">
            ✨ {item?.displayDate}
          </p>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_#4f46e5]"></span> New Users:
              </span>
              <span className="font-bold text-white text-sm">{item?.Registrations || 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"></span> Total Logins:
              </span>
              <span className="font-bold text-white text-sm">{item?.Logins || 0}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-slate-900 p-6 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.15)] border border-slate-800 mt-6 font-sans">
      
      {/* હેડર અને ફિલ્ટર ડ્રોપડાઉન */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h3 className="text-sm font-semibold tracking-wide uppercase text-slate-400">
            Platform Activity
          </h3>
          <p className="text-2xl font-bold text-white mt-1">Growth & Engagement</p>
        </div>
        
        <select 
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg px-3 py-2 font-medium outline-none cursor-pointer hover:bg-slate-750 transition-all shadow-md focus:border-indigo-500"
        >
          <option value="lastweek">Last 7 Days</option>
          <option value="month">All Months</option>
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
        </select>
      </div>

      {/* સ્મૂધ ટ્રેન્ડ ચાર્ટ */}
      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
            
            <defs>
              {/* ગ્રોથ ગ્રેડિએન્ટ શેડો */}
              <linearGradient id="regArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0}/>
              </linearGradient>
            </defs>

            {/* બેકગ્રાઉન્ડ લાઈન્સ */}
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            
            <XAxis 
              dataKey="name" 
              stroke="#64748b" 
              fontSize={11} 
              tickLine={false} 
              axisLine={false}
              dy={10}
            />
            <YAxis 
              stroke="#64748b" 
              fontSize={11} 
              tickLine={false} 
              axisLine={false}
              allowDecimals={false} 
            />
            
            {/* પતલી સ્કેનર લાઈન વાળો નવો હોવર થમ્બ (Cursor) */}
            <Tooltip 
              content={<CustomTooltip />} 
              cursor={{ stroke: '#334155', strokeWidth: 1, strokeDasharray: '4 4' }} 
            />
            
            <Legend 
              verticalAlign="top" 
              align="right"
              height={40} 
              iconType="circle" 
              iconSize={6}
              wrapperStyle={{ fontSize: '11px', paddingBottom: '20px', color: '#94a3b8' }}
            />
            
            {/* રજીસ્ટ્રેશન: ગ્રેડિએન્ટ શેડો સાથેનું સ્મૂધ એરિયા */}
            <Area 
              type="monotone" 
              dataKey="Registrations" 
              stroke="#4f46e5" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#regArea)" 
              name="New Registrations"
              activeDot={{ r: 5, stroke: '#818cf8', strokeWidth: 2, fill: '#slate-950' }}
            />
            
            {/* લોગિન્સ: એકદમ સ્લીક લાઈન વિથ પ્રીમિયમ ડૉટ્સ */}
            <Line 
              type="monotone" 
              dataKey="Logins" 
              stroke="#34d399" 
              strokeWidth={2}
              dot={{ r: 2, fill: '#34d399' }}
              name="Active Logins"
              activeDot={{ r: 5, stroke: '#6ee7b7', strokeWidth: 2, fill: '#slate-950' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default UserChart;
