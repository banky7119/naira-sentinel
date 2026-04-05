"use client"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function DecayChart({ amount, rate }: { amount: number, rate: number }) {
  const data = Array.from({ length: 6 }, (_, i) => ({
    year: 2026 + i,
    value: Math.round(amount / Math.pow(1 + (rate / 100), i)),
  }));

  return (
    /* We add a fixed height here so Recharts always has a positive number to work with */
    <div className="w-full h-[300px] min-h-[300px]"> 
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis 
            dataKey="year" 
            stroke="#64748b" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
          />
          <YAxis hide={true} /> {/* Hiding YAxis keeps it clean, tooltips show the numbers */}
      <Tooltip 
  contentStyle={{ 
    backgroundColor: '#0f172a', 
    border: 'none', 
    borderRadius: '8px' 
  }}
  itemStyle={{ color: '#fff' }}
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  formatter={(value: any) => {
    if (value === undefined || value === null) return ["N/A", "Value"];
    
    // We safely convert whatever comes in into a number
    const numValue = Array.isArray(value) 
      ? Number(value[0]) 
      : Number(value);

    return [`₦${numValue.toLocaleString()}`, "Purchasing Power"];
  }}
/>
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#ef4444" 
            fill="url(#colorValue)" 
            strokeWidth={3} 
            animationDuration={1000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}