import React, { useState } from 'react';
import { CAPTAINCIES } from '../constants';
import { Member } from '../types';
import { Icons } from './Icon';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

interface CaptainciesProps {
  members: Member[];
  onMemberClick: (member: Member) => void;
}

const Captaincies: React.FC<CaptainciesProps> = ({ members, onMemberClick }) => {
  const [selectedId, setSelectedId] = useState<string>(CAPTAINCIES[0].id);
  const selectedCaptaincy = CAPTAINCIES.find(c => c.id === selectedId);
  const captain = members.find(m => m.id === selectedCaptaincy?.leaderId);
  const teamMembers = members.filter(m => m.captaincyId === selectedId && m.id !== selectedCaptaincy?.leaderId);

  // Mock data for the pie chart based on stats
  const chartData = selectedCaptaincy?.stats.map(s => ({ name: s.name, value: s.value })) || [];
  const COLORS = ['#4f46e5', '#8b5cf6', '#ec4899', '#f43f5e'];

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-8rem)] gap-6">
      {/* Sidebar List */}
      <div className="w-full lg:w-1/4 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <h3 className="font-bold text-gray-700 flex items-center gap-2">
            <Icons.Layout size={18} className="text-indigo-600" />
            Kaptanlıklar
          </h3>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {CAPTAINCIES.map((cap) => (
            <button
              key={cap.id}
              onClick={() => setSelectedId(cap.id)}
              className={`w-full text-left p-3 rounded-xl transition-all duration-200 flex items-center justify-between group
                ${selectedId === cap.id 
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-sm' 
                  : 'hover:bg-gray-50 text-gray-600 border border-transparent'}
              `}
            >
              <span className="font-medium text-sm">{cap.name}</span>
              <Icons.ChevronRight size={16} className={`transition-transform duration-200 ${selectedId === cap.id ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`} />
            </button>
          ))}
        </div>
      </div>

      {/* Detail View */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-y-auto p-6 lg:p-8">
        {selectedCaptaincy && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedCaptaincy.name}</h2>
                <p className="text-gray-600 leading-relaxed max-w-2xl">{selectedCaptaincy.description}</p>
              </div>
              
              {/* Leader Card */}
              {captain && (
                <div 
                  onClick={() => onMemberClick(captain)}
                  className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-center gap-4 cursor-pointer hover:shadow-md transition-all shrink-0 min-w-[250px]"
                >
                  <img src={captain.avatarUrl} alt={captain.name} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
                  <div>
                    <span className="text-xs font-bold text-indigo-500 uppercase tracking-wide">Kaptan</span>
                    <h4 className="font-bold text-gray-900">{captain.name}</h4>
                  </div>
                </div>
              )}
            </div>

            {/* Stats & Chart Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
               <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <h4 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <Icons.Award size={18} /> Performans Metrikleri
                  </h4>
                  <div className="space-y-4">
                    {selectedCaptaincy.stats.map((stat, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                        <span className="text-sm text-gray-600">{stat.name}</span>
                        <span className="font-bold text-gray-900">{stat.value}</span>
                      </div>
                    ))}
                  </div>
               </div>
               
               <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex flex-col items-center justify-center">
                  <h4 className="font-semibold text-gray-700 mb-2 w-full text-left">Dağılım</h4>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={chartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <RechartsTooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
               </div>
            </div>

            {/* Members Tree/Grid */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Icons.Users size={20} className="text-gray-400" />
                Ekip Üyeleri ({teamMembers.length})
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {teamMembers.map(member => (
                  <div 
                    key={member.id}
                    onClick={() => onMemberClick(member)}
                    className="group relative p-4 rounded-xl border border-gray-200 hover:border-indigo-300 bg-white hover:shadow-lg transition-all duration-200 cursor-pointer"
                  >
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Icons.ChevronRight className="text-indigo-400" size={16} />
                    </div>
                    
                    <div className="flex items-center gap-4">
                       <img src={member.avatarUrl} className="w-12 h-12 rounded-full bg-gray-100 object-cover" alt={member.name} />
                       <div className="overflow-hidden">
                         <h4 className="font-bold text-gray-800 text-sm truncate">{member.name}</h4>
                         <p className="text-xs text-gray-500 truncate mt-0.5">{member.title}</p>
                       </div>
                    </div>
                    
                    <div className="mt-4 pt-3 border-t border-gray-50 flex flex-wrap gap-1">
                      {member.skills.slice(0, 2).map((s, i) => (
                        <span key={i} className="text-[10px] px-1.5 py-0.5 bg-gray-50 text-gray-600 rounded">
                          {s.name}
                        </span>
                      ))}
                      {member.skills.length > 2 && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-gray-50 text-gray-600 rounded">+{member.skills.length - 2}</span>
                      )}
                    </div>
                  </div>
                ))}
                
                {/* Empty State / Add Member Placeholder */}
                <div className="border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center p-4 text-gray-400 hover:text-indigo-500 hover:border-indigo-300 hover:bg-indigo-50/50 transition-colors cursor-pointer group min-h-[140px]">
                   <div className="w-10 h-10 rounded-full bg-gray-50 group-hover:bg-white flex items-center justify-center mb-2 transition-colors">
                     <Icons.Users size={20} />
                   </div>
                   <span className="text-xs font-medium">Yeni Üye Ekle</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Captaincies;