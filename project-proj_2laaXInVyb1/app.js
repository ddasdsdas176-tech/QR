// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-primary"
            >
              Reload Workspace
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  // Theme State
  const [theme, setTheme] = React.useState(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  React.useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const [mainImage, setMainImage] = React.useState(null);
  const [qrImage, setQrImage] = React.useState(null);
  const [settings, setSettings] = React.useState({
    corner: 'bottom-right', 
    sizePercentage: 20, 
    margin: 20, 
    opacity: 1.0, 
    backgroundFill: false, 
    customX: 80, 
    customY: 80, 
    removeQrBackground: false, 
  });
  
  const canvasRef = React.useRef(null);

  const handleReset = () => {
    setSettings({
      corner: 'bottom-right',
      sizePercentage: 20,
      margin: 20,
      opacity: 1.0,
      backgroundFill: false,
      customX: 80,
      customY: 80,
      removeQrBackground: false,
    });
  };

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleDownload = (format) => {
    if (canvasRef.current) {
      canvasRef.current.downloadImage(format);
    }
  };

  try {
    return (
      <div className="flex flex-col h-screen overflow-hidden bg-[var(--bg-panel)] transition-colors duration-200" data-name="app" data-file="app.js">
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        <div className="flex flex-1 overflow-hidden">
            {/* Left Sidebar: Controls */}
            <aside className="w-[340px] flex-shrink-0 border-r border-[var(--border-color)] bg-[var(--bg-panel)] overflow-y-auto flex flex-col z-20 shadow-xl shadow-[var(--shadow-color)] transition-colors duration-200">
                
                {/* Section 1: Assets */}
                <div className="panel-section">
                    <div className="panel-title">
                        <span className="icon-layers w-4 h-4"></span> Assets
                    </div>
                    <div className="space-y-3">
                        <ImageUploader 
                            label="Main Image" 
                            icon="image"
                            image={mainImage} 
                            onImageChange={setMainImage} 
                            accept="image/*"
                            placeholder="Base Image"
                        />
                        <ImageUploader 
                            label="QR Code" 
                            icon="qr-code"
                            image={qrImage} 
                            onImageChange={setQrImage} 
                            accept="image/png, image/jpeg"
                            placeholder="QR Overlay"
                        />
                    </div>
                </div>

                {/* Section 2: Configuration */}
                <div className="panel-section flex-1">
                     <div className="flex items-center justify-between mb-4">
                        <div className="panel-title mb-0">
                            <span className="icon-sliders-horizontal w-4 h-4"></span> Configuration
                        </div>
                        <button 
                          onClick={handleReset}
                          className="text-[10px] font-medium text-gray-400 hover:text-[var(--accent-color)] flex items-center gap-1 uppercase tracking-wide transition-colors"
                          title="Reset to defaults"
                        >
                          <span className="icon-rotate-ccw w-3 h-3"></span> Reset
                        </button>
                     </div>
                     
                     <Controls 
                        settings={settings} 
                        onChange={updateSetting} 
                        disabled={!mainImage || !qrImage}
                     />
                </div>

                {/* Section 3: Export Actions */}
                <div className="p-5 border-t border-[var(--border-color)] bg-[var(--bg-element)]">
                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        onClick={() => handleDownload('png')}
                        disabled={!mainImage || !qrImage}
                        className="btn btn-primary w-full shadow-md"
                      >
                        <span className="icon-download w-4 h-4 mr-2"></span> PNG
                      </button>
                      <button 
                        onClick={() => handleDownload('jpg')}
                        disabled={!mainImage || !qrImage}
                        className="btn btn-secondary w-full"
                      >
                         <span className="icon-file-image w-4 h-4 mr-2"></span> JPG
                      </button>
                    </div>
                    {!mainImage || !qrImage ? (
                        <p className="text-[10px] text-center text-amber-600 mt-2 font-medium">
                            Import assets to enable export
                        </p>
                    ) : null}
                </div>
            </aside>

            {/* Main Area: Canvas */}
            <main className="flex-1 bg-[var(--bg-canvas)] relative overflow-hidden flex flex-col transition-colors duration-200">
                
                {/* Toolbar / Info Bar */}
                <div className="h-10 bg-[var(--bg-panel)] border-b border-[var(--border-color)] flex items-center justify-between px-4 flex-shrink-0 transition-colors duration-200">
                    <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                        <span className="icon-mouse-pointer-2 w-3 h-3"></span>
                        <span>Preview Mode</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                         <span>{mainImage ? `${mainImage.width} x ${mainImage.height}px` : 'No Image'}</span>
                         {mainImage && qrImage && (
                            <span className="flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Ready
                            </span>
                         )}
                    </div>
                </div>

                {/* Canvas Container */}
                <div className="flex-1 overflow-auto flex items-center justify-center p-8 relative">
                   {/* Checkerboard Pattern for Transparency */}
                   <div className="absolute inset-0 opacity-5 pointer-events-none" 
                        style={{
                            backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%), linear-gradient(-45deg, #000 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #000 75%), linear-gradient(-45deg, transparent 75%, #000 75%)',
                            backgroundSize: '20px 20px',
                            backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
                        }}
                   ></div>
                   
                   <CanvasPreview 
                      ref={canvasRef}
                      mainImage={mainImage} 
                      qrImage={qrImage} 
                      settings={settings} 
                   />
                </div>
            </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);