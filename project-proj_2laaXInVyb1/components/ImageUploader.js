function ImageUploader({ label, icon, image, onImageChange, accept, placeholder }) {
  const fileInputRef = React.useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          onImageChange({
            src: event.target.result,
            width: img.width,
            height: img.height,
            file: file
          });
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClear = (e) => {
    e.stopPropagation();
    onImageChange(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full" data-name="image-uploader" data-file="components/ImageUploader.js">
      <div 
        onClick={() => fileInputRef.current.click()}
        className={`
            relative group cursor-pointer border rounded-lg transition-all duration-200 overflow-hidden
            ${image 
                ? 'border-[var(--border-color)] bg-[var(--bg-panel)] hover:border-[var(--text-secondary)]' 
                : 'border-dashed border-[var(--border-color)] hover:border-[var(--accent-color)] hover:bg-[var(--bg-element)] h-20'}
        `}
      >
        <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept={accept} 
            className="hidden" 
        />
        
        {image ? (
            <div className="flex items-center p-2 gap-3">
                <div className="w-10 h-10 bg-[var(--bg-element)] rounded border border-[var(--border-color)] overflow-hidden flex-shrink-0">
                    <img src={image.src} alt="Preview" className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow min-w-0">
                    <p className="text-xs font-semibold text-[var(--text-main)] truncate">{label}</p>
                    <p className="text-[10px] text-[var(--text-secondary)] truncate">{image.file.name}</p>
                </div>
                <button 
                    onClick={handleClear}
                    className="p-1.5 rounded hover:bg-red-500/10 text-[var(--text-secondary)] hover:text-red-500 transition-colors"
                >
                    <span className="icon-x w-3.5 h-3.5"></span>
                </button>
            </div>
        ) : (
            <div className="flex flex-col items-center justify-center h-full">
                <div className="flex items-center gap-2 text-[var(--text-secondary)] group-hover:text-[var(--accent-color)] transition-colors">
                    <span className={`icon-${icon} w-4 h-4`}></span>
                    <span className="text-xs font-medium">{placeholder}</span>
                </div>
            </div>
        )}
      </div>
    </div>
  );
}