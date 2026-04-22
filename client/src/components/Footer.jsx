import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import Twitter from "../assets/x.png";
import Github from "../assets/github.png";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Sparkles size={20} />
            <span className="font-semibold">AI Image Studio</span>
          </div>
          
          <div className="flex gap-6">
            <Link to="/create" className="hover:text-purple-400 transition">
              Create New Image
            </Link>
          </div>
          
          <div className="flex gap-4">
            <a href="#" className="hover:text-purple-400 transition">
              <img src={Github} alt="X" className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-purple-400 transition">
              <img src={Twitter} alt="X" className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="text-center text-gray-400 text-sm mt-6 pt-6 border-t border-gray-800">
          © 2026 AI Image Studio - Generate stunning images with AI
        </div>
      </div>
    </footer>
  );
}