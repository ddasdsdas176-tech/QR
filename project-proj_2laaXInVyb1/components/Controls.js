function Controls({ settings, onChange, disabled }) {
  
  const handleRangeChange = (e) => {
    const { name, value } = e.target;
    onChange(name, parseFloat(value));
  };

  const corners = [
    { id: 'top-left', icon: 'arrow-up-left', label: 'TL' },
    { id: 'top-right', icon: 'arrow-up-right', label: 'TR' },
    { id: 'bottom-left', icon: 'arrow-down-left', label: 'BL' },
    { id: 'bottom-right', icon: 'arrow-down-right', label: 'BR' },
    { id: 'custom', icon: 'move', label: 'Free' },
  ];

  return (
    <div className={`space-y-5 ${disabled ? 'opacity-40 pointer-events-none grayscale' : ''}`} data-name="controls" data-file="components/Controls.js">
      
      {/* Position Control */}
      <div>
        <label className="input-label flex items-center justify-between">
            Position
            <span className="text-[10px] text-gray-400 font-normal normal-case">Select corner or free move</span>
        </label>
        <div className="grid grid-cols-5 gap-1">
            {corners.map((corner) => (
                <button
                    key={corner.id}
                    onClick={() => onChange('corner', corner.id)}
                    title={corner.label}
                    className={`
                        flex items-center justify-center h-9 rounded border text-sm transition-all
                        ${settings.corner === corner.id 
                            ? 'border-[var(--primary-color)] bg-[var(--primary-color)] text-white shadow-sm' 
                            : 'border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-700'}
                    `}
                >
                    <span className={`icon-${corner.icon} w-4 h-4`}></span>
                </button>
            ))}
        </div>
      </div>

      {/* Custom Position Sliders (Conditional) */}
      {settings.corner === 'custom' && (
        <div className="p-3 bg-[var(--bg-element)] rounded border border-[var(--border-color)] space-y-3 animate-in fade-in slide-in-from-top-1 duration-200">
             <div className="grid grid-cols-2 gap-3">
                 <div>
                    <label className="flex justify-between text-[10px] text-[var(--text-secondary)] mb-1">
                        X Axis <span className="font-mono text-[var(--text-main)]">{Math.round(settings.customX)}%</span>
                    </label>
                    <input 
                        type="range" name="customX" min="0" max="100" step="1"
                        value={settings.customX} onChange={handleRangeChange} 
                        className="custom-range"
                    />
                </div>
                <div>
                    <label className="flex justify-between text-[10px] text-gray-500 mb-1">
                        Y Axis <span className="font-mono text-[var(--text-main)]">{Math.round(settings.customY)}%</span>
                    </label>
                    <input 
                        type="range" name="customY" min="0" max="100" step="1"
                        value={settings.customY} onChange={handleRangeChange} 
                        className="custom-range"
                    />
                </div>
             </div>
        </div>
      )}

      {/* Size Control */}
      <div>
        <div className="flex justify-between mb-1.5 items-center">
            <label className="input-label mb-0">Scale</label>
            <span className="text-[10px] font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 border border-gray-200">{settings.sizePercentage}%</span>
        </div>
        <input 
            type="range" name="sizePercentage" min="5" max="50" step="1"
            value={settings.sizePercentage} onChange={handleRangeChange} 
            className="custom-range"
        />
      </div>

      {/* Margin Control */}
      <div>
        <div className="flex justify-between mb-1.5 items-center">
            <label className="input-label mb-0">Padding / Margin</label>
            <span className="text-[10px] font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 border border-gray-200">{settings.margin}px</span>
        </div>
        <input 
            type="range" name="margin" min="0" max="200" step="1"
            value={settings.margin} onChange={handleRangeChange} 
            className="custom-range"
        />
      </div>

      {/* Opacity Control */}
      <div>
        <div className="flex justify-between mb-1.5 items-center">
            <label className="input-label mb-0">Opacity</label>
            <span className="text-[10px] font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 border border-gray-200">{Math.round(settings.opacity * 100)}%</span>
        </div>
        <input 
            type="range" name="opacity" min="0.1" max="1.0" step="0.05"
            value={settings.opacity} onChange={handleRangeChange} 
            className="custom-range"
        />
      </div>

      <div className="pt-2 border-t border-dashed border-gray-200 space-y-3">
           {/* Background Fill */}
           <div className="flex items-center justify-between group">
                <label className="input-label cursor-pointer mb-0 normal-case text-gray-600 group-hover:text-gray-900" htmlFor="bg-fill">
                    Fill Background (White)
                </label>
                <div className="relative inline-block w-8 h-4">
                    <input 
                        type="checkbox" name="backgroundFill" id="bg-fill" 
                        className="peer sr-only"
                        checked={settings.backgroundFill}
                        onChange={(e) => onChange('backgroundFill', e.target.checked)}
                    />
                    <div className="w-8 h-4 bg-gray-300 rounded-full peer-checked:bg-[var(--accent-color)] transition-colors"></div>
                    <div className="absolute left-0.5 top-0.5 bg-white w-3 h-3 rounded-full transition-transform peer-checked:translate-x-4"></div>
                </div>
           </div>

           {/* Remove QR Background */}
           <div className="flex items-center justify-between group">
                <label className="input-label cursor-pointer mb-0 normal-case text-gray-600 group-hover:text-gray-900" htmlFor="qr-bg-remove">
                    Transparent QR Code
                </label>
                <div className="relative inline-block w-8 h-4">
                    <input 
                        type="checkbox" name="removeQrBackground" id="qr-bg-remove" 
                        className="peer sr-only"
                        checked={settings.removeQrBackground}
                        onChange={(e) => onChange('removeQrBackground', e.target.checked)}
                    />
                    <div className="w-8 h-4 bg-gray-300 rounded-full peer-checked:bg-[var(--accent-color)] transition-colors"></div>
                    <div className="absolute left-0.5 top-0.5 bg-white w-3 h-3 rounded-full transition-transform peer-checked:translate-x-4"></div>
                </div>
           </div>
       </div>

    </div>
  );
}