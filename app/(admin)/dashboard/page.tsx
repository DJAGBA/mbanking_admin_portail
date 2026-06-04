'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { getUsers } from '@/services/users.service';
import { getPlans } from '@/services/plans.service';
import { getRateLimits } from '@/services/rate-limits.service';
import { getUrlLimits } from '@/services/url-limits.service';
import { getBanks } from '@/services/bank.service';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Users, DollarSign, Zap, Link, Building2 } from 'lucide-react';
// the sample modules configuration for the dashboard, which includes the key, label, icon, color, background color, href for navigation and a fetch function to get the count of items for each module to display in the statistics cards
const MODULES = [
  { key: 'users', label: 'Utilisateurs', icon: Users, color: 'text-[#A78BFA]', bg: 'bg-[#A78BFA]/15', href: '/users', fetch: () => getUsers(1, 1) },
  { key: 'plans', label: 'Plans tarifaires', icon: DollarSign, color: 'text-[#A8E6CF]', bg: 'bg-[#A8E6CF]/20', href: '/plans', fetch: () => getPlans(1, 1) },
  { key: 'rateLimits', label: 'Rate Limits', icon: Zap, color: 'text-[#A78BFA]', bg: 'bg-[#A78BFA]/15', href: '/rate-limits', fetch: () => getRateLimits(1, 1) },
  { key: 'urlLimits', label: 'URL Limits', icon: Link, color: 'text-[#88D8B0]', bg: 'bg-[#88D8B0]/20', href: '/url-limits', fetch: () => getUrlLimits(1, 1) },
  { key: 'banks', label: 'Banques', icon: Building2, color: 'text-[#4ECDC4]', bg: 'bg-[#4ECDC4]/10', href: '/banks', fetch: () => getBanks(1, 1) },
];
// the sample dashboard page which displays key statistics and charts about the platform, with quick access buttons to different sections and a section for platform activity with an area chart, as well as sections for API versions and top plans with a bar chart and progress bars respectively
const AREA_DATA = {
  day: [
    { name: 'Lun', utilisateurs: 18, plans: 8 },
    { name: 'Mar', utilisateurs: 22, plans: 12 },
    { name: 'Mer', utilisateurs: 15, plans: 10 },
    { name: 'Jeu', utilisateurs: 28, plans: 14 },
    { name: 'Ven', utilisateurs: 20, plans: 35 },
    { name: 'Sam', utilisateurs: 20, plans: 9 },
    { name: 'Dim', utilisateurs: 12, plans: 6 },
  ],
  week: [
    { name: 'S1', utilisateurs: 120, plans: 60 },
    { name: 'S2', utilisateurs: 70, plans: 140 },
    { name: 'S3', utilisateurs: 100, plans: 85 },
    { name: 'S4', utilisateurs: 100, plans: 105 },
  ],
  month: [
    { name: 'Jan', utilisateurs: 20, plans: 40 },
    { name: 'Fev', utilisateurs: 35, plans: 70 },
    { name: 'Mar', utilisateurs: 55, plans: 45 },
    { name: 'Avr', utilisateurs: 90, plans: 60 },
    { name: 'Mai', utilisateurs: 130, plans: 80 },
    { name: 'Juin', utilisateurs: 100, plans: 70 },
    { name: 'Juil', utilisateurs: 110, plans: 75 },
    { name: 'Aout', utilisateurs: 80, plans: 50 },
    { name: 'Sep', utilisateurs: 95, plans: 65 },
    { name: 'Oct', utilisateurs: 120, plans: 80 },
    { name: 'Nov', utilisateurs: 90, plans: 150 },
    { name: 'Dec', utilisateurs: 100, plans: 180 },
  ],
};
// Sample data for the charts, which can be replaced with real data fetched from the API for more accurate and dynamic statistics
const barData = [
  { name: 'v1', valeur: 123 },
  { name: 'v2', valeur: 53 },
  { name: 'v3', valeur: 150 },
];

const topPlans = [
  { name: 'Premium', value: 35 },
  { name: 'Standard', value: 60 },
  { name: 'Free', value: 85 },
];
// A reusable card component for sections in the dashboard, which takes a title and children as props and applies consistent styling for layout and appearance
function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm w-full overflow-hidden">
      <h2 className="text-lg font-bold text-gray-900 mb-6">{title}</h2>
      {children}
    </div>
  );
}
// Main component for the dashboard page, which manages the state for statistics values, loading state and selected period for the activity chart, and fetches the necessary data on mount to display in the cards and charts, with navigation to different sections of the admin panel
export default function DashboardPage() {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<'day' | 'week' | 'month'>('week');

  const fetchAllStats = useCallback(async () => {
    setLoading(true);
    try {
      const results = await Promise.allSettled(MODULES.map(m => m.fetch()));
      const newValues: Record<string, number> = {};

      MODULES.forEach((m, i) => {
        if (results[i].status === 'fulfilled') {
          const resValue = (results[i] as PromiseFulfilledResult<any>).value;
          newValues[m.key] = resValue?.data?.pagination?.total ?? 0;
        } else {
          newValues[m.key] = 0;
        }
      });

      setValues(newValues);
    } catch (error) {
      console.error("Erreur lors du traitement des compteurs de statistiques", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllStats();
  }, [fetchAllStats]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {MODULES.map(m => {
          const Icon = m.icon;
          return (
            <button
              key={m.key}
              onClick={() => router.push(m.href)}
              className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md hover:border-[#A78BFA]/30 transition-all text-left"
            >
              <div className={`p-3 rounded-xl ${m.bg} w-fit mb-3`}>
                <Icon className={`w-5 h-5 ${m.color}`} />
              </div>
              {loading ? (
                <div className="h-7 w-12 bg-gray-100 rounded animate-pulse mb-1" />
              ) : (
                <p className="text-2xl font-bold text-gray-900">{values[m.key] ?? 0}</p>
              )}
              <p className="text-sm text-gray-500">{m.label}</p>
            </button>
          );
        })}
      </div>
      <SectionCard title="Activité de la plateforme">
        <div className="flex flex-wrap gap-2 mb-4">
          {(['day', 'week', 'month'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                period === p
                  ? 'bg-[#A78BFA]/15 text-[#6D28D9] border-[#A78BFA]/30'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#A78BFA]/30'
              }`}
            >
              {p === 'day' ? 'Jour' : p === 'week' ? 'Semaine' : 'Mois'}
            </button>
          ))}
        </div>
        <div className="w-full h-[350px]">
          <ResponsiveContainer width="100%" height="100%" minWidth={100}>
            <AreaChart data={AREA_DATA[period]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A78BFA" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#A78BFA" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorPlans" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A8E6CF" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#A8E6CF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', fontSize: '12px' }} />
              <Area type="monotone" dataKey="utilisateurs" stroke="#A78BFA" strokeWidth={2} fill="url(#colorUsers)" name="Utilisateurs" />
              <Area type="monotone" dataKey="plans" stroke="#A8E6CF" strokeWidth={2} fill="url(#colorPlans)" name="Plans" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SectionCard title="Versions API">
          <div className="w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%" minWidth={100}>
              <BarChart data={barData} layout="vertical" margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={40} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', fontSize: '12px' }} />
                <Bar dataKey="valeur" fill="#94A3B8" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Top Plans">
          <div className="space-y-4">
            {topPlans.map(item => (
              <div key={item.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{item.name}</span>
                  <span className="font-semibold text-gray-900">{item.value}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="h-2 rounded-full bg-[#94A3B8]" style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Actions rapides">
          <div className="space-y-2">
            {MODULES.map(m => {
              const Icon = m.icon;
              return (
                <button
                  key={m.key}
                  onClick={() => router.push(m.href)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
                >
                  <div className={`p-2 ${m.bg} rounded-lg`}>
                    <Icon className={`w-4 h-4 ${m.color}`} />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{m.label}</span>
                </button>
              );
            })}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}