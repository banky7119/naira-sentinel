"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { 
  ShieldAlert, 
  TrendingDown, 
  Zap, 
  Info, 
  Landmark, 
  Globe, 
  Coins,
  LucideIcon,
  RefreshCw
} from "lucide-react";
import { DecayChart } from "@/components/decay-chart";

// --- Constants: April 2026 "Street Prices" ---
const MARKET_BASKET = {
  rice: { name: "50kg Bag of Rice", price: 85000 },
  petrol: { name: "Liter of Fuel", price: 750 },
};

// --- Sub-Component: Street Price Index Card ---
const StreetPriceCard = ({ 
  label, 
  currentPrice, 
  amount, 
  inflation 
}: { 
  label: string, 
  currentPrice: number, 
  amount: number, 
  inflation: number 
}) => {
  const currentQty = Math.floor(amount / currentPrice);
  const futurePrice = currentPrice * (1 + inflation / 100);
  const futureQty = Math.floor(amount / futurePrice);
  const qtyLost = currentQty - futureQty;

  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 hover:bg-white/10 transition-colors">
      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{label}</p>
      <div className="flex justify-between items-end">
        <div>
          <p className="text-2xl font-black text-white">{currentQty.toLocaleString()} <span className="text-[10px] font-normal text-slate-500 uppercase">Now</span></p>
          <p className="text-sm font-bold text-red-500">{futureQty.toLocaleString()} <span className="text-[10px] font-normal opacity-70 uppercase">in 12m</span></p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold text-red-400 uppercase leading-none">Erosion</p>
          <p className="text-xl font-black text-red-500">-{qtyLost.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

// --- Sub-Component: Hedge Strategy Card ---
const HedgeCard = ({ title, yield_rate, inflation, icon: Icon }: { 
  title: string, 
  yield_rate: number, 
  inflation: number, 
  icon: LucideIcon 
}) => {
  const realReturn = ((1 + yield_rate / 100) / (1 + inflation / 100) - 1) * 100;
  const isPositive = realReturn > 0;

  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center hover:bg-white/10 transition-colors">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-slate-800 rounded-lg text-blue-400">
          <Icon size={18} />
        </div>
        <div>
          <p className="text-[10px] font-bold text-slate-500 uppercase">{title}</p>
          <p className="text-lg font-black text-white">{yield_rate}% <span className="text-[10px] text-slate-400 font-normal">Yield</span></p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Real Return</p>
        <p className={`text-lg font-black ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
          {isPositive ? '+' : ''}{realReturn.toFixed(1)}%
        </p>
      </div>
    </div>
  );
};

export default function Home() {
  // Global State
  const [nominalAmount, setNominalAmount] = useState(1000000);
  const [inflationRate, setInflationRate] = useState(26.5);
  const [isUsdView, setIsUsdView] = useState(false);
  const [exchangeRate, setExchangeRate] = useState(1550);
  const [devaluation, setDevaluation] = useState(12.0);

  // Economic Logic
  const safeInflation = inflationRate === -100 ? -99.9 : inflationRate;
  const realValue1Yr = nominalAmount / (1 + (safeInflation / 100));
  const lossAmount = nominalAmount - realValue1Yr;
  
  // FX Logic
  const currentUsdValue = nominalAmount / exchangeRate;
  const futureExchangeRate = exchangeRate * (1 + devaluation / 100);
  const futureUsdValue = realValue1Yr / (1 + devaluation / 100);
  const usdLoss = currentUsdValue - futureUsdValue;

  return (
    <main className="min-h-screen bg-[#020617] text-slate-200 p-6 md:p-12 lg:p-16 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-800 pb-8">
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tighter flex items-center gap-3 text-white italic">
              <ShieldAlert className="text-red-500 not-italic" size={32} /> NAIRA SENTINEL
            </h1>
            <p className="text-slate-500 font-medium text-sm">
              Lagos Financial Intelligence Unit • Japa Index & Wealth Preservation v2.0
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-full">
               <p className="text-[10px] font-black text-red-500 uppercase tracking-widest animate-pulse">Macro Alert: High Decay Environment</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar: Controls */}
          <aside className="lg:col-span-3 space-y-6">
            <Card className="bg-slate-900 border-slate-800 text-white shadow-2xl overflow-hidden">
              <CardHeader className="border-b border-slate-800 bg-white/5">
                <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Zap size={14} className="text-yellow-500" /> Economic Parameters
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-8">
                {/* Currency Switcher */}
                <div className="flex items-center justify-between p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-[10px] font-bold text-slate-500 uppercase ml-2">Perspective</span>
                  <div className="flex bg-slate-900 rounded-md p-1">
                    <button onClick={() => setIsUsdView(false)} className={`px-3 py-1 rounded text-[10px] font-bold transition-all ${!isUsdView ? 'bg-red-600 text-white' : 'text-slate-500'}`}>NGN</button>
                    <button onClick={() => setIsUsdView(true)} className={`px-3 py-1 rounded text-[10px] font-bold transition-all ${isUsdView ? 'bg-blue-600 text-white' : 'text-slate-500'}`}>USD</button>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Initial Capital (₦)</label>
                  <Input 
                    type="number" 
                    value={nominalAmount} 
                    onChange={(e) => setNominalAmount(Number(e.target.value))} 
                    className="bg-slate-950 border-slate-800 text-xl font-bold h-12 focus:ring-red-500" 
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-red-500">Inflation (%)</label>
                    <span className="text-xl font-black text-red-500">{inflationRate}%</span>
                  </div>
                  <Slider value={[inflationRate]} min={5} max={60} step={0.1} onValueChange={(val) => setInflationRate(Array.isArray(val) ? val[0] : val)} />
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-800">
                  <div className="flex justify-between items-end">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-blue-400">Devaluation (%)</label>
                    <span className="text-xl font-black text-blue-400">{devaluation}%</span>
                  </div>
                  <Slider value={[devaluation]} min={0} max={50} step={0.5} onValueChange={(val) => setDevaluation(Array.isArray(val) ? val[0] : val)} />
                </div>

                <div className="p-4 bg-blue-500/5 rounded-xl border border-blue-500/10 flex gap-3">
                  <RefreshCw className="text-blue-500 shrink-0" size={18} />
                  <p className="text-[11px] text-slate-400 leading-relaxed italic">
                    Spot Rate: ₦{exchangeRate}/$1. Japa index simulates global purchasing power loss.
                  </p>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Main Dashboard Section */}
          <section className="lg:col-span-9 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* 1. Value Summary */}
              <Card className={`bg-slate-900 border-slate-800 text-white flex flex-col justify-center min-h-[220px] transition-all border-l-4 ${isUsdView ? 'border-l-blue-600' : 'border-l-red-600'}`}>
                <CardContent className="space-y-4">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    {isUsdView ? "Global Position (USD)" : "Purchasing Power (NGN)"}
                  </p>
                  <h2 className="text-5xl font-black tracking-tighter">
                    {isUsdView ? "$" : "₦"}
                    {(isUsdView ? futureUsdValue : realValue1Yr).toLocaleString(undefined, {maximumFractionDigits: isUsdView ? 2 : 0})}
                  </h2>
                  <div className="flex items-center gap-2 text-red-500 font-bold text-sm">
                    <TrendingDown size={16} /> 
                    {isUsdView ? "$" : "₦"}
                    {(isUsdView ? usdLoss : lossAmount).toLocaleString(undefined, {maximumFractionDigits: isUsdView ? 2 : 0})} 
                    <span className="text-[10px] opacity-60 uppercase">{isUsdView ? "FX/Infl Decay" : "Erosion"}</span>
                  </div>
                </CardContent>
              </Card>

              {/* 2. Street Price Index */}
              <div className="space-y-3">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Street Price Index (PPP)</h3>
                <StreetPriceCard label="50kg Bag of Rice" currentPrice={MARKET_BASKET.rice.price} amount={nominalAmount} inflation={inflationRate} />
                <StreetPriceCard label="Fuel (Liters)" currentPrice={MARKET_BASKET.petrol.price} amount={nominalAmount} inflation={inflationRate} />
              </div>

              {/* 3. Hedge Strategies */}
              <div className="space-y-3">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Mitigation Strategies</h3>
                <HedgeCard title="Treasury Bills" yield_rate={18.5} inflation={inflationRate} icon={Landmark} />
                <HedgeCard title="Eurobond (USD)" yield_rate={24.2} inflation={inflationRate} icon={Globe} />
                <HedgeCard title="Crypto / Stable" yield_rate={31.0} inflation={inflationRate} icon={Coins} />
              </div>

            </div>

            {/* Projection Chart */}
            <Card className="bg-slate-900 border-slate-800 text-white overflow-hidden shadow-2xl">
              <CardHeader className="border-b border-slate-800 bg-white/5 py-4 px-6 flex flex-row items-center justify-between">
                <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-widest">5-Year Multi-Variable Forecast</CardTitle>
                <div className="text-[10px] text-slate-400 uppercase font-black px-2 py-1 bg-slate-950 rounded border border-slate-800">
                  Model: Fisher Equation + FX Volatility
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <DecayChart amount={nominalAmount} rate={inflationRate} />
              </CardContent>
            </Card>
          </section>

        </div>

        <footer className="text-center pt-8 border-t border-slate-900 text-slate-600">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em]">Economic Data Research Unit • Lekki, Lagos • 2026</p>
        </footer>
      </div>
    </main>
  );
}