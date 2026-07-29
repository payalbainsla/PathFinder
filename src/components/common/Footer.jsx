function Footer() {
  return (
    <footer className="px-6 py-10 bg-[#0F0B1A] border-t border-white/10">
      
      <div className="max-w-3xl mx-auto text-center">
        
        <p className="text-white font-medium text-lg mb-1">
          PathFinder
        </p>
        <p className="text-gray-500 text-sm mb-6">
          Your path to a tech career
        </p>

        <div className="flex justify-center gap-6 text-gray-400 text-sm mb-6">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it Works</a>
        </div>

        <div className="border-t border-white/10 pt-6">
          <p className="text-gray-500 text-xs">
            © 2026 PathFinder. All rights reserved.
          </p>
        </div>

      </div>

    </footer>
  );
}

export default Footer;