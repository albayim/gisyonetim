import React, { useState, useMemo } from 'react';
import { CAPTAINCIES } from '../constants';
import { Member } from '../types';
import { Icons } from './Icon';

interface MemberListProps {
  members: Member[];
  onMemberClick: (member: Member) => void;
}

const MemberList: React.FC<MemberListProps> = ({ members, onMemberClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredMembers = useMemo(() => {
    return members.filter(m => 
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.skills.some(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm, members]);

  const getCaptaincyName = (id?: string) => {
    return CAPTAINCIES.find(c => c.id === id)?.name || 'Bağımsız';
  };

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">UGGS Üyeleri</h2>
          <p className="text-gray-500 text-sm mt-1">Girişimci Savaşçısı topluluğunun tüm üyeleri</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="İsim, yetkinlik veya unvan ara..." 
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredMembers.map(member => (
          <div 
            key={member.id}
            onClick={() => onMemberClick(member)}
            className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col items-center text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-indigo-50 to-blue-50 opacity-50 transition-opacity group-hover:opacity-100"></div>
            
            <div className="relative mb-4">
              <div className="w-24 h-24 rounded-full p-1 bg-white shadow-md">
                <img src={member.avatarUrl} alt={member.name} className="w-full h-full rounded-full object-cover" />
              </div>
              <span className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></span>
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
            <p className="text-indigo-600 text-sm font-medium mb-4">{member.title}</p>
            
            <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-6 bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
              <Icons.GitGraph size={12} />
              {getCaptaincyName(member.captaincyId)}
            </div>

            <div className="w-full pt-4 border-t border-gray-100 mt-auto">
               <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-2">Yetkinlikler</p>
               <div className="flex flex-wrap justify-center gap-1.5">
                  {member.skills.slice(0, 3).map(skill => (
                    <span key={skill.name} className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-md">
                      {skill.name}
                    </span>
                  ))}
               </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredMembers.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
          <Icons.Search size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900">Sonuç Bulunamadı</h3>
          <p className="text-gray-500">Aramanızla eşleşen üye yok. Lütfen farklı anahtar kelimeler deneyin.</p>
        </div>
      )}
    </div>
  );
};

export default MemberList;