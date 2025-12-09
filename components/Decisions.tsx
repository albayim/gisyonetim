import React from 'react';
import { DECISIONS } from '../constants';
import { Icons } from './Icon';

const getStatusColor = (status: string) => {
  switch (status) {
    case 'approved': return 'bg-green-100 text-green-700 border-green-200';
    case 'rejected': return 'bg-red-100 text-red-700 border-red-200';
    case 'implemented': return 'bg-blue-100 text-blue-700 border-blue-200';
    default: return 'bg-yellow-100 text-yellow-700 border-yellow-200';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'approved': return <Icons.CheckCircle size={16} />;
    case 'rejected': return <Icons.XCircle size={16} />;
    case 'implemented': return <Icons.PlayCircle size={16} />;
    default: return <Icons.Clock size={16} />;
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'approved': return 'Onaylandı';
    case 'rejected': return 'Reddedildi';
    case 'implemented': return 'Uygulandı';
    default: return 'Beklemede';
  }
};

const Decisions: React.FC = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
           <h2 className="text-2xl font-bold text-gray-900">Alınan Kararlar</h2>
           <p className="text-gray-500 mt-1">Girişimci Savaşçısı yönetim süreçlerinde alınan stratejik kararlar.</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors shadow-lg shadow-indigo-200">
          <Icons.FileText size={18} />
          Yeni Karar Öner
        </button>
      </div>

      <div className="grid gap-6">
        {DECISIONS.map((decision) => (
          <div key={decision.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className={`absolute top-0 left-0 w-1 h-full ${getStatusColor(decision.status).split(' ')[0].replace('bg', 'bg-opacity-100 bg')}`}></div>
            
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                   <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border ${getStatusColor(decision.status)}`}>
                     {getStatusIcon(decision.status)}
                     {getStatusLabel(decision.status)}
                   </span>
                   <span className="text-xs text-gray-400 font-mono flex items-center gap-1">
                      <Icons.Clock size={12} /> {decision.date}
                   </span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                  {decision.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {decision.description}
                </p>
                
                <div className="flex items-center gap-2">
                   {decision.tags.map(tag => (
                     <span key={tag} className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded hover:bg-gray-200">
                       #{tag}
                     </span>
                   ))}
                   <span className="text-xs text-gray-400 ml-auto flex items-center gap-1">
                      <Icons.User size={12} /> {decision.author}
                   </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Decisions;