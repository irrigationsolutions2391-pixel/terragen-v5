import React, { memo } from 'react';
import { ShieldAlert, Globe, TrendingUp, DollarSign, Lock } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import TerraGenFutureUI from './TerraGenV5.future.ui';

const brand = "TERRA-GEN v5";
const owner = "Hugo Vazquez";

export default function TerraGenV5(): JSX.Element {
  const leads = [
    { id: 'naples', area: 'Naples', project: 'Luxury Hardscape', fee: '$25' },
    { id: 'ftmyers', area: 'Ft. Myers', project: 'Commercial Irrigation', fee: '$15' },
    { id: 'sarasota', area: 'Sarasota', project: 'Estate Softscape', fee: '$40' },
  ];

  return (
    <div className="min-h-screen bg-[#05070A] text-slate-100 font-sans">
      <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-2 flex justify-center items-center gap-3">
        <ShieldAlert className="w-4 h-4 text-amber-500" aria-hidden="true" />
        <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest">
          Legal Status: Marketing & Lead Brokerage Platform — No Contractor License Required
        </p>
      </div>

      <main className="max-w-[1400px] mx-auto p-8">
        <header className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-emerald-500 w-3 h-3 rounded-full animate-pulse shadow-[0_0_10px_#10b981]" aria-hidden="true" />
              <p className="text-xs font-bold text-emerald-500 tracking-[0.3em] uppercase">System Live</p>
            </div>
            <h1 className="text-6xl font-black italic tracking-tighter text-white">{brand}</h1>
            <p className="text-slate-500 font-bold text-sm mt-2 uppercase tracking-widest">Master Command: {owner}</p>
          </div>

          <div className="flex gap-4">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
              <p className="text-[10px] text-slate-500 font-black uppercase mb-1">Terra-Coin Reserve</p>
              <p className="text-3xl font-black text-emerald-400">🪙 1,250.00</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatBox label="Total Ad Revenue" value="$12.4k" icon={<TrendingUp />} color="text-blue-400" />
          <StatBox label="Active Connections" value="84" icon={<Globe />} color="text-emerald-400" />
          <StatBox label="Lead Payouts" value="$5,290" icon={<DollarSign />} color="text-cyan-400" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black italic uppercase text-white tracking-tight">Available Lead Inventory</h2>
              <span className="text-[10px] bg-slate-800 px-3 py-1 rounded-full font-bold">UPDATED: JUST NOW</span>
            </div>

            <div className="space-y-4">
              {leads.map(lead => (
                <LeadCard key={lead.id} area={lead.area} project={lead.project} fee={lead.fee} />
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-b from-slate-900 to-black border border-slate-800 rounded-[2.5rem] p-8">
            <h3 className="text-lg font-black italic uppercase text-emerald-500 mb-6 flex items-center gap-2">
              Coin Utility
            </h3>
            <div className="space-y-6">
              <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl">
                <p className="text-xs font-bold text-slate-400 mb-1 uppercase text-center tracking-widest">Market Price</p>
                <p className="text-2xl font-black text-white text-center italic">1 🪙 = $1.12 USD</p>
              </div>
              <button className="w-full bg-white text-black font-black py-4 rounded-xl hover:bg-emerald-400 transition-colors uppercase italic text-sm tracking-widest">
                Stake Coins
              </button>
              <div className="pt-4 border-t border-slate-800 italic text-[10px] text-slate-500 text-center uppercase tracking-widest leading-relaxed">
                Tokens used for priority bidding and multi-branch scaling.
              </div>
            </div>
          </div>
        </div>

        <TerraGenFutureUI />

        <footer className="mt-20 pt-8 border-t border-slate-900 text-center opacity-40">
          <p className="text-[9px] font-medium tracking-[0.2em] leading-loose text-slate-500">
            © {new Date().getFullYear()} {brand} SYSTEMS. ALL RIGHTS RESERVED. <br />
            TERRA-GEN OPERATES EXCLUSIVELY AS A LEAD REFERRAL AND DIGITAL ADVERTISING INTERMEDIARY. <br />
            WE DO NOT PERFORM LICENSED CONTRACTING SERVICES.
          </p>
        </footer>
      </main>
      <Analytics />
    </div>
  );
}

type StatBoxProps = {
  label: string;
  value: string;
  icon?: React.ReactNode;
  color?: string;
};

const StatBox = memo(function StatBox({ label, value, icon, color = 'text-white' }: StatBoxProps) {
  return (
    <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] hover:border-slate-700 transition-all">
      <div className={`${color} mb-4`}>{icon}</div>
      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-4xl font-black italic text-white">{value}</p>
    </div>
  );
});

type LeadCardProps = {
  area: string;
  project: string;
  fee: string;
};

const LeadCard = memo(function LeadCard({ area, project, fee }: LeadCardProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex justify-between items-center group hover:border-emerald-500/50 transition-all">
      <div>
        <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">{area}</p>
        <h4 className="text-xl font-black italic uppercase tracking-tight text-white group-hover:text-emerald-400 transition-colors">{project}</h4>
      </div>
      <div className="flex items-center gap-6">
        <div className="text-right">
          <p className="text-xs font-black text-white">FEE: {fee}</p>
          <p className="text-[9px] font-bold text-slate-500 uppercase italic">Referral Cost</p>
        </div>
        <button
          type="button"
          className="bg-emerald-600 text-white font-black px-6 py-3 rounded-xl hover:bg-emerald-500 transition-all text-[10px] uppercase flex items-center gap-2 italic focus:outline-none focus:ring-2 focus:ring-emerald-400"
          aria-label={`Unlock lead for ${project} in ${area} (${fee})`}
        >
          UNLOCK LEAD <Lock className="w-3 h-3" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
});
