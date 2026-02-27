import React from 'react';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, 
  XAxis, YAxis, Tooltip, AreaChart, Area, Legend
} from 'recharts';
import { 
  ShieldCheck, Timer, Receipt, Rocket, Map, Globe, 
  TrendingUp, Users, CheckCircle2, ChevronRight,
  Target, BarChart3, PieChart as PieIcon, Layers
} from 'lucide-react';
import { motion } from 'framer-motion';

const COLORS = ['#0D9488', '#3B82F6', '#F59E0B', '#E11D48', '#8B5CF6'];

export const HeroVisual = () => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    className="relative w-full aspect-square flex items-center justify-center"
  >
    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full blur-3xl animate-pulse" />
    <div className="glass-card p-8 w-full max-w-md relative z-10 flex flex-col gap-6">
      {[
        { label: "Bookings", value: "25k+", icon: TrendingUp },
        { label: "Partners", value: "120+", icon: Users },
        { label: "Growth", value: "45%", icon: Rocket },
      ].map((stat, i) => (
        <motion.div 
          key={i}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: i * 0.1 }}
          className="flex items-center gap-4 p-4 rounded-xl bg-white/50 dark:bg-slate-800/50"
        >
          <div className="p-3 bg-primary/10 rounded-lg text-primary">
            <stat.icon size={24} />
          </div>
          <div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
            <div className="text-2xl font-bold">{stat.value}</div>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export const ProblemVisual = () => (
  <div className="grid grid-cols-2 gap-4">
    {[
      { title: "Manual Ops", severity: "High", color: "bg-red-500" },
      { title: "No SLA", severity: "Critical", color: "bg-orange-500" },
      { title: "Risk", severity: "High", color: "bg-red-500" },
      { title: "Pricing", severity: "Medium", color: "bg-yellow-500" },
    ].map((item, i) => (
      <motion.div
        key={i}
        whileHover={{ y: -5 }}
        className="glass-card p-6 flex flex-col items-center gap-3 text-center"
      >
        <div className={`w-3 h-3 rounded-full ${item.color} animate-ping`} />
        <div className="font-bold">{item.title}</div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">{item.severity}</div>
      </motion.div>
    ))}
  </div>
);

export const SolutionVisual = () => (
  <div className="flex flex-col gap-4">
    {[
      { title: "Verified Network", icon: ShieldCheck, desc: "Mandatory KYC for all vendors" },
      { title: "Instant SLA", icon: Timer, desc: "90% confirmation in < 2 mins" },
      { title: "Digital Payments", icon: Receipt, desc: "Automated billing and escrow" },
    ].map((item, i) => (
      <motion.div
        key={i}
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: i * 0.1 }}
        className="glass-card p-6 flex items-center gap-6"
      >
        <div className="p-4 bg-primary text-white rounded-full">
          <item.icon size={28} />
        </div>
        <div>
          <div className="text-lg font-bold">{item.title}</div>
          <div className="text-sm text-muted-foreground">{item.desc}</div>
        </div>
      </motion.div>
    ))}
  </div>
);

export const ProductVisual = () => (
  <div className="flex flex-col md:flex-row items-center justify-between gap-4 w-full relative">
    <div className="absolute hidden md:block top-1/2 left-0 right-0 h-1 bg-primary/20 -translate-y-1/2 z-0" />
    {[1, 2, 3, 4, 5].map((num) => (
      <motion.div
        key={num}
        whileHover={{ scale: 1.1 }}
        className="relative z-10 w-16 h-16 rounded-full glass-card flex items-center justify-center font-bold text-xl border-primary text-primary"
      >
        {num}
      </motion.div>
    ))}
  </div>
);

export const MarketSizeVisual = () => {
  const data = [
    { name: 'TAM', value: 5600 },
    { name: 'SAM', value: 150 },
    { name: 'SOM', value: 1.5 },
  ];
  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#0D9488" radius={[10, 10, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const BusinessModelVisual = () => {
  const data = [
    { name: 'Commissions', value: 70 },
    { name: 'Subscriptions', value: 20 },
    { name: 'Featured', value: 10 },
  ];
  return (
    <div className="w-full h-[400px] flex flex-col items-center">
      <div className="glass-card p-4 mb-8 text-center w-full">
        <div className="text-xs uppercase text-muted-foreground">Unit Economics</div>
        <div className="text-2xl font-bold text-primary">$120 AOV × 10% = $12 Gross</div>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export const CompetitionVisual = () => (
  <div className="overflow-x-auto w-full glass-card">
    <table className="w-full text-left">
      <thead>
        <tr className="border-b">
          <th className="p-4 text-xs uppercase text-muted-foreground">Feature</th>
          <th className="p-4 text-xs uppercase">Globals</th>
          <th className="p-4 text-xs uppercase bg-primary/10">SafarTrip</th>
        </tr>
      </thead>
      <tbody>
        {[
          "SLA Confirmation",
          "Verified Partners",
          "Escalation Support",
          "Local Payments",
          "One-stop Service"
        ].map((feat, i) => (
          <tr key={feat} className="border-b last:border-0">
            <td className="p-4 font-medium text-sm">{feat}</td>
            <td className="p-4 text-muted-foreground text-center">-</td>
            <td className="p-4 text-primary text-center bg-primary/5">
              <CheckCircle2 size={18} className="mx-auto" />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const TractionVisual = () => {
  const data = [
    { month: 'Jan', bookings: 400 },
    { month: 'Feb', bookings: 700 },
    { month: 'Mar', bookings: 1200 },
    { month: 'Apr', bookings: 1800 },
    { month: 'May', bookings: 2500 },
  ];
  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0D9488" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#0D9488" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="bookings" stroke="#0D9488" fillOpacity={1} fill="url(#colorBookings)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const AskVisual = () => {
  const data = [
    { name: 'Product', value: 40 },
    { name: 'Growth', value: 30 },
    { name: 'Ops', value: 15 },
    { name: 'Legal', value: 10 },
    { name: 'Infra', value: 5 },
  ];
  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            innerRadius={80}
            outerRadius={120}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export const RoadmapVisual = () => (
  <div className="flex flex-col gap-6">
    {[
      { phase: "Phase 1: Scale UZ", icon: Rocket, status: "Current" },
      { phase: "Phase 2: Central Asia", icon: Map, status: "2027" },
      { phase: "Phase 3: Global EM", icon: Globe, status: "2028+" },
    ].map((step, i) => (
      <div key={i} className="flex items-center gap-4">
        <div className="p-4 glass-card text-primary shrink-0">
          <step.icon size={24} />
        </div>
        <div className="flex-1 border-b pb-2">
          <div className="font-bold">{step.phase}</div>
          <div className="text-xs text-muted-foreground">{step.status}</div>
        </div>
      </div>
    ))}
  </div>
);

export const BeachheadVisual = () => (
  <div className="relative w-full aspect-video bg-primary/5 rounded-2xl flex items-center justify-center overflow-hidden">
    <div className="text-primary opacity-20 absolute inset-0 flex items-center justify-center p-8">
      <svg viewBox="0 0 500 300" className="w-full h-full fill-current">
        <path d="M50,150 L100,100 L200,80 L300,100 L400,150 L450,200 L400,250 L300,280 L150,250 L50,200 Z" />
      </svg>
    </div>
    <motion.div 
      animate={{ y: [0, -10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="relative z-10 flex flex-col items-center gap-2"
    >
      <div className="p-4 bg-primary text-white rounded-full shadow-2xl">
        <Map size={48} />
      </div>
      <div className="bg-white dark:bg-slate-900 px-4 py-2 rounded-full shadow-lg font-bold border border-primary/20">Samarkand Pilot</div>
    </motion.div>
  </div>
);

export const TeamVisual = () => (
  <div className="grid grid-cols-2 gap-4">
    {[
      { name: "Alisher K.", role: "CEO", bio: "Ex-Booking.com Regional" },
      { name: "Sardor M.", role: "CTO", bio: "Built major UZ fintechs" },
      { name: "Laylo T.", role: "COO", bio: "10y in UZ Tourism Board" },
      { name: "Aziz R.", role: "Growth", bio: "Digital Marketing Expert" },
    ].map((member, i) => (
      <div key={i} className="glass-card p-4 text-center">
        <div className="w-12 h-12 bg-primary/10 rounded-full mx-auto mb-2 flex items-center justify-center font-bold text-primary">
          {member.name[0]}
        </div>
        <div className="font-bold text-sm">{member.name}</div>
        <div className="text-[10px] text-primary uppercase font-bold">{member.role}</div>
        <div className="text-[10px] text-muted-foreground mt-1">{member.bio}</div>
      </div>
    ))}
  </div>
);

export const WhyNowVisual = () => (
  <div className="space-y-4">
    {[
      { year: "2024", text: "E-Visa Launch & Direct Flights" },
      { year: "2025", text: "Massive Infrastructure Investment" },
      { year: "2026", text: "SafarTrip Market Dominance" },
    ].map((item, i) => (
      <div key={i} className="flex gap-4 items-start">
        <div className="text-primary font-bold text-lg pt-1">{item.year}</div>
        <div className="glass-card p-4 flex-1">{item.text}</div>
      </div>
    ))}
  </div>
);

export const GoToMarketVisual = () => {
  const data = [
    { name: 'Supply', value: 80 },
    { name: 'Demand', value: 65 },
    { name: 'Partners', value: 50 },
  ];
  return (
    <div className="w-full h-[400px] flex flex-col gap-8">
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" width={80} stroke="#0D9488" fontSize={12} fontWeight="bold" />
            <Tooltip />
            <Bar dataKey="value" fill="#0D9488" radius={[0, 10, 10, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="glass-card p-4 space-y-2">
        <div className="text-xs font-bold uppercase text-primary">90-Day Plan</div>
        {["Direct Vendor Training", "B2B2C Pilots", "Regional Launch"].map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-sm font-medium">
            <CheckCircle2 size={14} className="text-primary" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export const VisualModule: React.FC<{ config: { type: string } }> = ({ config }) => {
  switch (config.type) {
    case 'hero': return <HeroVisual />;
    case 'problem': return <ProblemVisual />;
    case 'solution': return <SolutionVisual />;
    case 'product': return <ProductVisual />;
    case 'whyNow': return <WhyNowVisual />;
    case 'beachhead': return <BeachheadVisual />;
    case 'marketSize': return <MarketSizeVisual />;
    case 'businessModel': return <BusinessModelVisual />;
    case 'goToMarket': return <GoToMarketVisual />; 
    case 'competition': return <CompetitionVisual />;
    case 'traction': return <TractionVisual />;
    case 'ask': return <AskVisual />;
    case 'roadmap': return <RoadmapVisual />;
    case 'team': return <TeamVisual />;
    case 'contact': return <HeroVisual />; // Placeholder or contact specific
    default: return <div className="glass-card p-12 text-center text-muted-foreground">Visual Placeholder</div>;
  }
};