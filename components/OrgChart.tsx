import React, { useMemo } from 'react';
import { CAPTAINCIES } from '../constants';
import { Role, Member } from '../types';
import { Icons } from './Icon';

interface OrgChartProps {
  members: Member[];
  onMemberClick: (member: Member) => void;
}

const OrgNode = ({ 
  member, 
  label, 
  onClick, 
  subTitle 
}: { 
  member?: Member, 
  label?: string, 
  onClick?: () => void,
  subTitle?: string
}) => {
  return (
    <div 
      onClick={member ? onClick : undefined}
      className={`
        flex flex-col items-center p-3 rounded-xl border shadow-sm w-48 relative transition-all duration-300
        ${member 
          ? 'bg-white border-gray-200 hover:shadow-lg hover:border-blue-300 cursor-pointer group' 
          : 'bg-blue-50 border-blue-200'}
      `}
    >
      {member && (
        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md mb-2 group-hover:scale-105 transition-transform">
          <img src={member.avatarUrl} alt={member.name} className="w-full h-full object-cover" />
        </div>
      )}
      {!member && <div className="p-2 bg-blue-100 text-blue-600 rounded-full mb-2"><Icons.Users size={20} /></div>}
      
      <h4 className="text-sm font-bold text-gray-800 text-center leading-tight">
        {member ? member.name : label}
      </h4>
      <span className="text-xs text-gray-500 mt-1 text-center font-medium block px-2 py-0.5 bg-gray-50 rounded-md border border-gray-100">
        {member ? member.role : subTitle}
      </span>
      
      {/* Connector lines handled by parent usually, but here we can add connecting points */}
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-px h-3 bg-gray-300"></div>
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-px h-3 bg-gray-300"></div>
    </div>
  );
};

const OrgChart: React.FC<OrgChartProps> = ({ members, onMemberClick }) => {
  const leader = members.find(m => m.role === Role.LEADER);
  
  // Group members by captaincy
  const captaincyGroups = useMemo(() => {
    return CAPTAINCIES.map(cap => {
      const captain = members.find(m => m.id === cap.leaderId);
      const capMembers = members.filter(m => m.captaincyId === cap.id && m.id !== cap.leaderId);
      return {
        ...cap,
        captain,
        members: capMembers
      };
    });
  }, [members]);

  return (
    <div className="p-8 overflow-x-auto min-h-[calc(100vh-2rem)] bg-white/50 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center">
      <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2">
        <Icons.GitGraph className="text-indigo-600" />
        GİS Organizasyon Şeması
      </h2>

      {/* Level 1: Leader */}
      <div className="flex flex-col items-center mb-12 relative">
        {leader && (
           <div className="relative z-10">
             <div className="absolute -top-4 w-full h-4 bg-white/0"></div> {/* Spacer blocker */}
             <OrgNode member={leader} onClick={() => onMemberClick(leader)} />
           </div>
        )}
        {/* Vertical Line from Leader */}
        <div className="h-12 w-px bg-gray-300"></div>
      </div>

      {/* Level 2: Captaincies Container */}
      <div className="flex gap-16 relative">
        {/* Horizontal bar connecting captaincies */}
        <div className="absolute -top-12 left-24 right-24 h-px bg-gray-300 border-t border-gray-300"></div>
        
        {/* Vertical lines connecting to horizontal bar */}
        {/* This is simulated by the flex layout and spacing, specifically centered nodes */}

        {captaincyGroups.map((group) => (
          <div key={group.id} className="flex flex-col items-center relative">
             {/* Connector to parent */}
             <div className="absolute -top-12 h-12 w-px bg-gray-300"></div>

             {/* Captain Node */}
             {group.captain ? (
               <OrgNode member={group.captain} onClick={() => onMemberClick(group.captain)} />
             ) : (
               <OrgNode label={group.name} subTitle="Kaptan Aranıyor" />
             )}

             {/* Connector to children */}
             <div className="h-8 w-px bg-gray-300"></div>

             {/* Members Grid */}
             <div className="mt-4 pt-4 border-t border-gray-200 relative bg-gray-50/50 p-4 rounded-xl border-dashed">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-2 text-xs text-gray-400 font-mono">
                  {group.members.length} Üye
                </span>
                <div className="grid grid-cols-2 gap-4">
                  {group.members.map(member => (
                    <div 
                      key={member.id} 
                      onClick={() => onMemberClick(member)}
                      className="flex items-center gap-3 p-2 bg-white rounded-lg shadow-sm border border-gray-100 hover:border-indigo-300 cursor-pointer transition-colors w-40"
                    >
                      <img src={member.avatarUrl} className="w-8 h-8 rounded-full bg-gray-200" alt="" />
                      <div className="overflow-hidden">
                        <p className="text-xs font-bold text-gray-800 truncate">{member.name}</p>
                        <p className="text-[10px] text-gray-500 truncate">{member.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrgChart;