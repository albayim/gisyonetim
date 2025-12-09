import React, { useState, useEffect } from 'react';
import { Member, Skill } from '../types';
import { Icons } from './Icon';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface MemberModalProps {
  member: Member | null;
  onClose: () => void;
  onSave: (updatedMember: Member) => void;
}

const MemberModal: React.FC<MemberModalProps> = ({ member, onClose, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Member | null>(null);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(50);
  const [newHobby, setNewHobby] = useState('');

  useEffect(() => {
    setFormData(member);
    setIsEditing(false);
  }, [member]);

  if (!member || !formData) return null;

  const handleSave = () => {
    if (formData) {
      onSave(formData);
      setIsEditing(false);
    }
  };

  const handleChange = (field: keyof Member, value: any) => {
    setFormData(prev => prev ? ({ ...prev, [field]: value }) : null);
  };

  const handleSkillChange = (index: number, level: number) => {
    if (!formData) return;
    const newSkills = [...formData.skills];
    newSkills[index] = { ...newSkills[index], level };
    setFormData({ ...formData, skills: newSkills });
  };

  const handleDeleteSkill = (index: number) => {
    if (!formData) return;
    const newSkills = formData.skills.filter((_, i) => i !== index);
    setFormData({ ...formData, skills: newSkills });
  };

  const handleAddSkill = () => {
    if (!formData || !newSkillName.trim()) return;
    const newSkill: Skill = { name: newSkillName, level: newSkillLevel };
    setFormData({ ...formData, skills: [...formData.skills, newSkill] });
    setNewSkillName('');
    setNewSkillLevel(50);
  };

  const handleAddHobby = () => {
    if (!formData || !newHobby.trim()) return;
    if (!formData.hobbies.includes(newHobby.trim())) {
      setFormData({ ...formData, hobbies: [...formData.hobbies, newHobby.trim()] });
    }
    setNewHobby('');
  };

  const handleDeleteHobby = (hobby: string) => {
    if (!formData) return;
    setFormData({ ...formData, hobbies: formData.hobbies.filter(h => h !== hobby) });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="relative h-32 bg-gradient-to-r from-blue-600 to-indigo-700 shrink-0">
          <div className="absolute top-4 right-4 flex gap-2">
            {!isEditing ? (
              <button 
                onClick={() => setIsEditing(true)}
                className="p-2 bg-white/20 hover:bg-white/40 rounded-full text-white transition-colors"
                title="Düzenle"
              >
                <Icons.Edit size={20} />
              </button>
            ) : (
               <button 
                onClick={handleSave}
                className="p-2 bg-green-500 hover:bg-green-600 rounded-full text-white transition-colors shadow-lg"
                title="Kaydet"
              >
                <Icons.Save size={20} />
              </button>
            )}
            <button 
              onClick={onClose}
              className="p-2 bg-white/20 hover:bg-white/40 rounded-full text-white transition-colors"
            >
              <Icons.X size={20} />
            </button>
          </div>
          <div className="absolute -bottom-12 left-8">
            <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
              <img src={formData.avatarUrl} alt={formData.name} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-16 px-8 pb-8 overflow-y-auto">
          {/* Main Info Section */}
          <div className="mb-6 space-y-3">
            {isEditing ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                   <label className="block text-xs text-gray-500 font-semibold mb-1">Ad Soyad</label>
                   <input 
                     type="text" 
                     value={formData.name}
                     onChange={(e) => handleChange('name', e.target.value)}
                     className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                   />
                </div>
                <div>
                   <label className="block text-xs text-gray-500 font-semibold mb-1">Ünvan</label>
                   <input 
                     type="text" 
                     value={formData.title}
                     onChange={(e) => handleChange('title', e.target.value)}
                     className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                   />
                </div>
                <div className="md:col-span-2">
                   <label className="block text-xs text-gray-500 font-semibold mb-1">E-posta</label>
                   <div className="flex items-center gap-2 p-2 border border-gray-300 rounded-lg bg-gray-50">
                     <Icons.Mail size={16} className="text-gray-400" />
                     <input 
                        type="text" 
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="w-full bg-transparent outline-none"
                      />
                   </div>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900">{formData.name}</h2>
                <p className="text-blue-600 font-medium">{formData.title}</p>
                <div className="flex items-center gap-2 mt-2 text-gray-500 text-sm">
                  <Icons.Mail size={14} />
                  <span>{formData.email}</span>
                </div>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {/* Bio Section */}
              <div>
                <h3 className="text-sm uppercase tracking-wider text-gray-500 font-semibold mb-3 flex items-center gap-2">
                  <Icons.User size={16} /> Hakkında
                </h3>
                {isEditing ? (
                  <textarea 
                    value={formData.bio}
                    onChange={(e) => handleChange('bio', e.target.value)}
                    rows={4}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm leading-relaxed"
                  />
                ) : (
                  <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                    {formData.bio}
                  </p>
                )}
              </div>
              
              {/* Project Section */}
              <div>
                <h3 className="text-sm uppercase tracking-wider text-gray-500 font-semibold mb-3 flex items-center gap-2">
                  <Icons.Briefcase size={16} /> Mevcut Proje
                </h3>
                {isEditing ? (
                  <input 
                    type="text"
                    value={formData.project}
                    onChange={(e) => handleChange('project', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium text-blue-900"
                  />
                ) : (
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl text-blue-900 font-medium">
                    {formData.project}
                  </div>
                )}
              </div>

               {/* Hobbies Section */}
               <div>
                <h3 className="text-sm uppercase tracking-wider text-gray-500 font-semibold mb-3 flex items-center gap-2">
                  <Icons.Heart size={16} /> Hobiler
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.hobbies.map(hobby => (
                    <span key={hobby} className="px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-sm border border-pink-100 flex items-center gap-2">
                      {hobby}
                      {isEditing && (
                        <button onClick={() => handleDeleteHobby(hobby)} className="hover:text-pink-900">
                          <Icons.X size={12} />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
                {isEditing && (
                   <div className="flex gap-2">
                     <input 
                       type="text" 
                       value={newHobby}
                       onChange={(e) => setNewHobby(e.target.value)}
                       placeholder="Yeni hobi..."
                       className="flex-1 px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
                       onKeyDown={(e) => e.key === 'Enter' && handleAddHobby()}
                     />
                     <button 
                       onClick={handleAddHobby}
                       className="bg-indigo-100 text-indigo-700 p-1.5 rounded-lg hover:bg-indigo-200"
                     >
                       <Icons.Plus size={16} />
                     </button>
                   </div>
                )}
              </div>
            </div>

            {/* Skills Section */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm uppercase tracking-wider text-gray-500 font-semibold flex items-center gap-2">
                  <Icons.Award size={16} /> Yetkinlikler
                </h3>
              </div>
              
              {isEditing ? (
                <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  {formData.skills.map((skill, index) => (
                    <div key={index} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between">
                         <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                         <button onClick={() => handleDeleteSkill(index)} className="text-red-400 hover:text-red-600">
                           <Icons.Trash size={14} />
                         </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          value={skill.level} 
                          onChange={(e) => handleSkillChange(index, parseInt(e.target.value))}
                          className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                        <span className="text-xs text-gray-500 w-8 text-right">{skill.level}</span>
                      </div>
                    </div>
                  ))}
                  
                  <div className="pt-3 mt-3 border-t border-gray-200">
                     <p className="text-xs font-semibold text-gray-500 mb-2">Yeni Yetkinlik Ekle</p>
                     <div className="flex flex-col gap-2">
                        <input 
                          type="text" 
                          value={newSkillName}
                          onChange={(e) => setNewSkillName(e.target.value)}
                          placeholder="Yetkinlik adı"
                          className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
                        />
                        <div className="flex gap-2">
                          <input 
                            type="number" 
                            min="0"
                            max="100"
                            value={newSkillLevel}
                            onChange={(e) => setNewSkillLevel(parseInt(e.target.value))}
                            className="w-20 px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
                          />
                          <button 
                             onClick={handleAddSkill}
                             disabled={!newSkillName.trim()}
                             className="flex-1 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                             Ekle
                          </button>
                        </div>
                     </div>
                  </div>
                </div>
              ) : (
                <div className="h-64 w-full bg-white rounded-xl border border-gray-100 p-2 shadow-sm">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={formData.skills} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                      <XAxis type="number" domain={[0, 100]} hide />
                      <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 12}} />
                      <Tooltip cursor={{fill: 'transparent'}} />
                      <Bar dataKey="level" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={20}>
                          {formData.skills.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={['#4f46e5', '#8b5cf6', '#ec4899'][index % 3]} />
                          ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberModal;