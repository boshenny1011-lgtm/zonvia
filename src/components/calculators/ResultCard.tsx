interface ResultCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  accent?: boolean;
}

export function ResultCard({ icon, label, value, sub, accent }: ResultCardProps) {
  return (
    <div
      className={`rounded-2xl p-5 transition-all ${
        accent
          ? 'bg-[#f0f9eb] border border-[#4a9a32]/20'
          : 'bg-gray-50 border border-gray-100'
      }`}
    >
      <div className="flex items-center gap-2 mb-3">
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center ${
            accent ? 'bg-[#4a9a32]/10' : 'bg-gray-200/50'
          }`}
        >
          {icon}
        </div>
        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
          {label}
        </span>
      </div>
      <p className={`text-2xl font-extrabold tracking-tight ${accent ? 'text-[#3d8a28]' : 'text-gray-900'}`}>
        {value}
      </p>
      <p className="text-xs text-gray-500 mt-1">{sub}</p>
    </div>
  );
}
