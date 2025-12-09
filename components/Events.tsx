import React, { useEffect, useRef } from 'react';
import { Icons } from './Icon';

interface EventsProps {
  customEmbedCode?: string;
}

const Events: React.FC<EventsProps> = ({ customEmbedCode }) => {
  const embedContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = embedContainerRef.current;
    if (container && customEmbedCode) {
      // 1. Insert HTML (this handles iframes, divs, etc. but scripts won't run)
      container.innerHTML = customEmbedCode;

      // 2. Find all script tags that were inserted
      const scripts = container.getElementsByTagName('script');

      // 3. Re-create and replace them to force execution
      Array.from(scripts).forEach((oldScript: HTMLScriptElement) => {
        const newScript = document.createElement('script');
        
        // Copy attributes (src, id, data-*, etc.)
        Array.from(oldScript.attributes).forEach((attr) => {
          newScript.setAttribute(attr.name, attr.value);
        });

        // Copy inner script content if any
        newScript.textContent = oldScript.textContent;

        // Replace old script with new one
        if (oldScript.parentNode) {
          oldScript.parentNode.replaceChild(newScript, oldScript);
        }
      });
    }
  }, [customEmbedCode]);

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
        <div>
           <h2 className="text-2xl font-bold text-gray-900">Etkinlik Takvimi</h2>
           <p className="text-gray-500 mt-1">GİS ve UGGS için planlanan tüm etkinlikler, eğitimler ve toplantılar.</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors shadow-lg shadow-indigo-200">
          <Icons.Calendar size={18} />
          Etkinlik Ekle
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 pr-2">
        {/* Custom Embed Area */}
        {customEmbedCode && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col min-h-[500px]">
            <div className="bg-indigo-50 px-4 py-2 border-b border-indigo-100 flex items-center justify-between text-xs text-indigo-700">
                <span className="font-bold flex items-center gap-2">
                  <Icons.Layout size={14} />
                  Özel Takvim / Neatcal Entegrasyonu
                </span>
            </div>
            {/* 
                We use a ref here instead of dangerouslySetInnerHTML directly 
                to manually handle script execution for widgets like Neatcal.
            */}
            <div className="flex-1 w-full relative bg-white p-1">
              <div 
                ref={embedContainerRef}
                className="w-full h-full min-h-[500px] [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0 [&>iframe]:min-h-[500px]"
              >
                {/* Content injected via useEffect */}
              </div>
            </div>
          </div>
        )}

        {/* Default Google Calendar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col min-h-[600px]">
          {/* Info Bar */}
          <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center gap-2 text-xs text-gray-500">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              GİS Genel Takvimi
          </div>

          {/* Iframe Area */}
          <div className="flex-1 w-full bg-white relative">
              <iframe 
                  src="https://calendar.google.com/calendar/embed?height=600&wkst=2&bgcolor=%23ffffff&ctz=Europe%2FIstanbul&src=tr.turkish%23holiday%40group.v.calendar.google.com&color=%230B8043" 
                  style={{border: 0}} 
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  scrolling="yes"
                  title="GİS Takvimi"
                  className="w-full h-full min-h-[600px]"
              ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;