const CanvasPreview = React.forwardRef(({ mainImage, qrImage, settings }, ref) => {
    const canvasRef = React.useRef(null);
    const containerRef = React.useRef(null);

    React.useImperativeHandle(ref, () => ({
        downloadImage: (format) => {
            const canvas = canvasRef.current;
            if (!canvas) return;

            const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png';
            const dataUrl = canvas.toDataURL(mimeType, 0.9);
            
            const link = document.createElement('a');
            link.download = `qr-overlay-${Date.now()}.${format}`;
            link.href = dataUrl;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    }));

    React.useEffect(() => {
        if (!mainImage || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        canvas.width = mainImage.width;
        canvas.height = mainImage.height;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (settings.backgroundFill) {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        const mainImgObj = new Image();
        mainImgObj.src = mainImage.src;
        ctx.drawImage(mainImgObj, 0, 0);

        if (qrImage) {
            const qrImgObj = new Image();
            qrImgObj.src = qrImage.src;

            const qrWidth = (mainImage.width * settings.sizePercentage) / 100;
            const qrAspectRatio = qrImage.width / qrImage.height;
            const qrHeight = qrWidth / qrAspectRatio;

            let x, y;
            const margin = settings.margin;

            switch (settings.corner) {
                case 'top-left':
                    x = margin;
                    y = margin;
                    break;
                case 'top-right':
                    x = mainImage.width - qrWidth - margin;
                    y = margin;
                    break;
                case 'bottom-left':
                    x = margin;
                    y = mainImage.height - qrHeight - margin;
                    break;
                case 'custom':
                    x = (mainImage.width * settings.customX) / 100;
                    y = (mainImage.height * settings.customY) / 100;
                    
                    x = x - (qrWidth * (settings.customX / 100));
                    y = y - (qrHeight * (settings.customY / 100));
                    break;
                case 'bottom-right':
                default:
                    x = mainImage.width - qrWidth - margin;
                    y = mainImage.height - qrHeight - margin;
                    break;
            }

            ctx.globalAlpha = settings.opacity;
            
            if (settings.removeQrBackground) {
                const tempCanvas = document.createElement('canvas');
                tempCanvas.width = qrImgObj.width;
                tempCanvas.height = qrImgObj.height;
                const tempCtx = tempCanvas.getContext('2d');
                
                tempCtx.drawImage(qrImgObj, 0, 0);
                
                const imageData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
                const data = imageData.data;
                const threshold = 230; 
                
                for (let i = 0; i < data.length; i += 4) {
                    const r = data[i];
                    const g = data[i + 1];
                    const b = data[i + 2];
                    
                    if (r > threshold && g > threshold && b > threshold) {
                        data[i + 3] = 0; 
                    }
                }
                
                tempCtx.putImageData(imageData, 0, 0);
                ctx.drawImage(tempCanvas, x, y, qrWidth, qrHeight);
            } else {
                ctx.drawImage(qrImgObj, x, y, qrWidth, qrHeight);
            }
            
            ctx.globalAlpha = 1.0;
        }

    }, [mainImage, qrImage, settings]);

    if (!mainImage) {
        return (
            <div className="text-center text-[var(--text-secondary)] select-none animate-in fade-in duration-500 opacity-50" data-name="canvas-preview-empty" data-file="components/CanvasPreview.js">
                <div className="w-24 h-24 bg-[var(--bg-panel)] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner border border-[var(--border-color)]">
                    <span className="icon-image w-10 h-10 text-[var(--text-secondary)] opacity-50"></span>
                </div>
                <h3 className="text-lg font-medium text-[var(--text-main)]">Workspace Empty</h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-xs mx-auto">Upload a main image from the sidebar to begin editing.</p>
            </div>
        );
    }

    return (
        <div 
            ref={containerRef} 
            className="relative z-10 p-2 bg-white/50 backdrop-blur-sm dark:bg-white/5 rounded shadow-2xl ring-1 ring-black/5"
            data-name="canvas-preview" data-file="components/CanvasPreview.js"
            style={{ fontSize: 0 }} // Remove whitespace gaps
        >
            <canvas 
                ref={canvasRef}
                className="max-w-full max-h-[calc(100vh-180px)] object-contain"
            />
        </div>
    );
});