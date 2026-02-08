function Footer() {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-white border-t border-gray-200 mt-auto py-8" data-name="footer" data-file="components/Footer.js">
            <div className="container mx-auto px-4 max-w-6xl text-center">
                <p className="text-gray-500 text-sm">
                    &copy; {currentYear} QR Corner Overlay. All processing happens in your browser. No images are uploaded to any server.
                </p>
                <div className="mt-4 flex justify-center gap-4">
                    <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">Privacy Policy</a>
                    <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}