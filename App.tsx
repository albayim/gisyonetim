import React, { useState, useEffect } from 'react';
import { ViewState, Member } from './types';
import { MEMBERS } from './constants';
import { Icons } from './components/Icon';
import OrgChart from './components/OrgChart';
import Decisions from './components/Decisions';
import Captaincies from './components/Captaincies';
import MemberList from './components/MemberList';
import MemberModal from './components/MemberModal';
import Events from './components/Events';
import Settings from './components/Settings';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('SCHEMA');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [members, setMembers] = useState<Member[]>(MEMBERS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // State for Settings
  const [embedCode, setEmbedCode] = useState<string>('');

  // Load settings from local storage on mount
  useEffect(() => {
    const savedCode = localStorage.getItem('gis_embed_code');
    if (savedCode) {
      setEmbedCode(savedCode);
    }
  }, []);

  const handleSaveEmbedCode = (code: string) => {
    setEmbedCode(code);
    localStorage.setItem('gis_embed_code', code);
  };

  const handleMemberUpdate = (updatedMember: Member) => {
    setMembers(prev => prev.map(m => m.id === updatedMember.id ? updatedMember : m));
    setSelectedMember(updatedMember);
  };

  // Navigation Items
  const navItems = [
    { id: 'SCHEMA', label: 'GİS Şeması', icon: Icons.GitGraph },
    { id: 'DECISIONS', label: 'Kararlar', icon: Icons.FileText },
    { id: 'CAPTAINCIES', label: 'Kaptanlıklar', icon: Icons.Layout },
    { id: 'UGGS', label: 'UGGS Üyeleri', icon: Icons.Users },
    { id: 'EVENTS', label: 'Etkinlikler', icon: Icons.Calendar },
    { id: 'SETTINGS', label: 'Ayarlar', icon: Icons.Settings },
  ];

  const renderContent = () => {
    switch (currentView) {
      case 'SCHEMA':
        return <OrgChart members={members} onMemberClick={setSelectedMember} />;
      case 'DECISIONS':
        return <Decisions />;
      case 'CAPTAINCIES':
        return <Captaincies members={members} onMemberClick={setSelectedMember} />;
      case 'UGGS':
        return <MemberList members={members} onMemberClick={setSelectedMember} />;
      case 'EVENTS':
        return <Events customEmbedCode={embedCode} />;
      case 'SETTINGS':
        return <Settings embedCode={embedCode} onSaveEmbedCode={handleSaveEmbedCode} />;
      default:
        return <OrgChart members={members} onMemberClick={setSelectedMember} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          {/* Logo Area */}
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-indigo-200 shadow-lg">
                G
              </div>
              <h1 className="text-xl font-bold text-gray-800 tracking-tight">GİS Panel</h1>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-gray-500">
              <Icons.X size={24} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              // Add margin top before settings to separate it visually if it's the last item (Settings is last in array)
              const isSettings = item.id === 'SETTINGS';
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id as ViewState);
                    setIsSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm group
                    ${isActive 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-indigo-600'}
                    ${isSettings ? 'mt-8 border-t border-gray-100 pt-4' : ''}
                  `}
                >
                  <Icon size={20} className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-indigo-600'} />
                  {item.label}
                  {isActive && <Icons.ChevronRight size={16} className="ml-auto" />}
                </button>
              );
            })}
          </nav>

          {/* Footer User Profile */}
          <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                A
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-gray-800 truncate">Admin User</p>
                <p className="text-xs text-gray-500 truncate">Sistem Yöneticisi</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <button onClick={() => setIsSidebarOpen(true)} className="text-gray-600">
            <Icons.Layout size={24} />
          </button>
          <span className="font-bold text-gray-800">GİS Panel</span>
          <div className="w-6"></div> {/* Spacer */}
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 relative">
          <div className="max-w-7xl mx-auto h-full">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Member Modal */}
      <MemberModal 
        member={selectedMember} 
        onClose={() => setSelectedMember(null)}
        onSave={handleMemberUpdate}
      />
    </div>
  );
}

export default App;