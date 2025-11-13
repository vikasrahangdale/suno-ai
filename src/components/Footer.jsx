import "remixicon/fonts/remixicon.css";

const Footer = () => {
  return (
    <footer className="w-full bg-[#0c0c0c] text-gray-400 py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-start text-center md:text-left">
        <div>
          <h3 className="text-white mb-4 text-lg font-semibold">Brand</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Work at Suno</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Hub</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white mb-4 text-lg font-semibold">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Help</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Community Guidelines</a></li>
            <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="flex md:justify-end justify-center gap-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors text-xl" aria-label="Twitter">
            <i className="ri-twitter-x-line"></i>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors text-xl" aria-label="Instagram">
            <i className="ri-instagram-line"></i>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors text-xl" aria-label="TikTok">
            <i className="ri-tiktok-line"></i>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors text-xl" aria-label="Discord">
            <i className="ri-discord-line"></i>
          </a>
        </div>
      </div>

      <div className="text-center text-sm text-gray-500 mt-12">
        © 2025 Suno, Inc.
      </div>
    </footer>
  );
};

export default Footer;
