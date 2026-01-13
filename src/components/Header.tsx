import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2">
              <img
                src="/yaswa_logo_transparent.png"
                alt="Yaswa Technologie"
                className="h-8 w-auto"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                Yaswa Technologie
              </h1>
              <p className="text-indigo-100 text-sm font-medium">Gestion de Trésorerie</p>
            </div>
          </div>
          <Link
            to="/admin"
            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-2 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
}
