import React from 'react';
import { WifiOff, Bluetooth, Phone, ServerCog, TrendingUp, Sparkles, ShieldAlert } from 'lucide-react';

export default function TerraGenFutureUI(): JSX.Element {
  const brand = "TERRA-GEN v5";
  return (
    <section className="mt-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-xl font-black italic uppercase tracking-tight text-white mb-4">Marketplace & Roadmap</h2>
            <p className="text-slate-300 mb-4">Offline-first PWA, BluTube local networking (BLE mesh), VoIP/phone service via SIP/VoIP provider, and token-driven priority bidding (TERRA-COIN).</p>
            <div className="space-y-4">
              <div className="p-4 bg-slate-800 rounded-xl">
                <div className="flex justify-between">
                  <div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Lead Inventory</p>
                    <p className="font-black text-white text-lg">Dynamic marketplace, token-weighted auctions</p>
                  </div>
                  <div className="text-emerald-400"><TrendingUp /></div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FeatureCard title="Offline PWA" desc="Local queue + auto-sync" icon={<WifiOff />} />
                <FeatureCard title="BluTube (BLE)" desc="Local discovery & proximity bidding" icon={<Bluetooth />} />
                <FeatureCard title="Phone Service" desc="VoIP + SIP gateway (PSTN)" icon={<Phone />} />
                <FeatureCard title="Network Mode" desc="Promote devices as local cache/relay" icon={<ServerCog />} />
              </div>
            </div>
          </div>
        </div>

        <aside className="bg-gradient-to-b from-slate-900 to-black border border-slate-800 rounded-2xl p-6">
          <h3 className="text-lg font-black italic text-emerald-500">Token & Security</h3>
          <p className="text-slate-300 my-3">TERRA-COIN powers priority bidding, staking, and instant revenue routing. Consult counsel before issuing tokens; handle KYC/AML for payouts.</p>

          <div className="space-y-3 mt-4">
            <InfoTile title="Priority Bidding" value="Token-weighted auctions" icon={<Sparkles />} />
            <InfoTile title="Scaling" value="Multi-branch orchestration" icon={<TrendingUp />} />
            <InfoTile title="Security" value="E2E + encrypted local cache" icon={<ShieldAlert />} />
          </div>
        </aside>
      </div>
    </section>
  );
}

function FeatureCard({ title, desc, icon }: any) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl">
      <div className="flex items-start gap-3">
        <div className="text-cyan-400">{icon}</div>
        <div>
          <div className="font-black uppercase tracking-widest text-xs">{title}</div>
          <div className="text-sm text-slate-300">{desc}</div>
        </div>
      </div>
    </div>
  );
}

function InfoTile({ title, value, icon }: any) {
  return (
    <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
      <div className="text-emerald-400">{icon}</div>
      <div>
        <div className="text-xs font-black uppercase tracking-widest text-slate-400">{title}</div>
        <div className="font-black text-white">{value}</div>
      </div>
    </div>
  );
}
