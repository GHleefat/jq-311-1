import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "@/components/NavBar";
import Gallery from "@/pages/Gallery";
import AddStamp from "@/pages/AddStamp";
import Statistics from "@/pages/Statistics";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-parchment-100 bg-paper-texture">
        <NavBar />
        <main className="pb-16">
          <Routes>
            <Route path="/" element={<Gallery />} />
            <Route path="/add" element={<AddStamp />} />
            <Route path="/stats" element={<Statistics />} />
            <Route path="*" element={<Gallery />} />
          </Routes>
        </main>
        <footer className="border-t border-sepia-200 bg-parchment-100/80 py-4">
          <div className="container text-center">
            <p className="font-serif text-sm text-sepia-500">
              邮票图鉴 · 用心珍藏每一枚记忆
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}
