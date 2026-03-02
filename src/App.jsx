
import { Link, Route, Routes} from "react-router-dom";
import Page1 from "./Page1.jsx";
import Page2 from "./Page2.jsx";
import Page3 from "./page3.jsx";
export default function App() {

  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-gray-50">

      <header className="px-4 py-6 bg-white border-b border-gray-200 sm:px-8">
        <div className="flex items-center justify-between mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold tracking-tight text-indigo-600">
            66111484 [ Nahathai Saruansan ]
          </h1>
          <nav className="hidden space-x-8 text-sm font-medium text-gray-600 md:flex">
            <Link to="/" className="transition hover:text-indigo-500">Deer Escape</Link>
            <Link to="/Page2" className="transition hover:text-indigo-500">วันนี้กินอะไรดี?</Link>
            <Link to="/page3" className="transition hover:text-indigo-500">The Unusable Form</Link>
          </nav>
        </div>
      </header>

      <main className="flex items-center justify-center flex-grow p-6">
        <Routes>
          <Route path="/" element={<Page1 />} />
          <Route path="/Page2" element={<Page2/>} />
          <Route path="/page3" element={<Page3/>} />
        </Routes>
      </main>

      <footer className="py-8 bg-white border-t border-gray-200">
        <div className="px-4 mx-auto text-center max-w-7xl">
          <p className="text-sm tracking-widest text-gray-400 uppercase">
            Copyright 2026 DPU
          </p>
        </div>
      </footer>

    </div>
  )
}