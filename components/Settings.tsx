import React, { useState } from 'react';
import { Icons } from './Icon';

interface SettingsProps {
  embedCode: string;
  onSaveEmbedCode: (code: string) => void;
}

const Settings: React.FC<SettingsProps> = ({ embedCode, onSaveEmbedCode }) => {
  const [localCode, setLocalCode] = useState(embedCode);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    onSaveEmbedCode(localCode);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
           <h2 className="text-2xl font-bold text-gray-900">Ayarlar</h2>
           <p className="text-gray-500 mt-1">Sistem genelindeki yapılandırmalar ve tercihler.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <Icons.Calendar size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Etkinlik Sayfası Entegrasyonu</h3>
            <p className="text-gray-500 text-sm mt-1">
              Neatcal, Google Takvim veya diğer takvim uygulamalarından alacağınız <strong>Embed Code (Iframe)</strong> veya <strong>Widget Script</strong> kodunu buraya yapıştırın.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Embed Kodu / Script</label>
            <textarea
              value={localCode}
              onChange={(e) => setLocalCode(e.target.value)}
              placeholder="<iframe src='...' ...></iframe> veya <script ...></script>"
              className="w-full h-48 p-4 bg-gray-50 border border-gray-200 rounded-xl font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all resize-y"
            />
          </div>

          <div className="flex items-center justify-end gap-4">
             {showSuccess && (
                <span className="text-green-600 text-sm font-medium flex items-center gap-2 animate-in fade-in">
                  <Icons.CheckCircle size={16} />
                  Ayarlar başarıyla kaydedildi
                </span>
             )}
             <button 
               onClick={handleSave}
               className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-indigo-200 flex items-center gap-2"
             >
               <Icons.CheckCircle size={18} />
               Kaydet
             </button>
          </div>
        </div>
      </div>
      
      {/* Example Help Box */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-4">
         <Icons.Layout className="text-blue-600 shrink-0" size={24} />
         <div className="text-sm text-blue-800">
           <p className="font-bold mb-1">İpucu:</p>
           <p>Eklediğiniz kod, Etkinlikler sayfasında mevcut varsayılan takvimin hemen üzerinde görüntülenecektir. Hem &lt;iframe&gt; hem de &lt;script&gt; etiketleri desteklenmektedir.</p>
         </div>
      </div>
    </div>
  );
};

export default Settings;