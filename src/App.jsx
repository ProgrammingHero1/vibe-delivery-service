import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';

export default function App() {
  return (
    <div className="min-h-screen bg-base-200">
      <nav className="p-4">
        <Link to="/" className="btn btn-ghost normal-case text-xl">Vibe Delivery</Link>
      </nav>
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
}
