import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import RoutesTab from "./adapters/ui/tabs/RoutesTab";
import CompareTab from "./adapters/ui/tabs/CompareTab";
import BankingTab from "./adapters/ui/tabs/BankingTab";
import PoolingTab from "./adapters/ui/tabs/PoolingTab";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-900 text-white">
        {/* ✅ Responsive Navigation */}
        <nav className="flex flex-wrap justify-center gap-3 sm:gap-6 py-3 bg-gray-800 text-sm sm:text-base shadow-md">
          <Link className="hover:text-blue-400 transition-colors" to="/">
            Routes
          </Link>
          <Link className="hover:text-blue-400 transition-colors" to="/compare">
            Compare
          </Link>
          <Link className="hover:text-blue-400 transition-colors" to="/banking">
            Banking
          </Link>
          <Link className="hover:text-blue-400 transition-colors" to="/pooling">
            Pooling
          </Link>
        </nav>

        {/* ✅ Main Content Area */}
        <main className="flex-1 p-6 sm:p-8 overflow-x-auto">
          <Routes>
            <Route path="/" element={<RoutesTab />} />
            <Route path="/compare" element={<CompareTab />} />
            <Route path="/banking" element={<BankingTab />} />
            <Route path="/pooling" element={<PoolingTab />} />
          </Routes>
        </main>

        {/* ✅ Footer */}
        <footer className="bg-gray-800 text-center py-3 text-xs text-gray-400 border-t border-gray-700">
          FuelEU Maritime Dashboard © {new Date().getFullYear()}
        </footer>
      </div>
    </Router>
  );
}
