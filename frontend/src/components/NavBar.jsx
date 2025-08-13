import React from "react";

export default function NavBar() {
  return (
    <header className="flex items-center justify-between max-w-6xl mx-auto">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-teal-400 flex items-center justify-center shadow-lg">
          <svg width="20" height="20" viewBox="0 0 24 24" className="text-white" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 className="text-xl font-semibold">Token Explorer</h1>
      </div>

      <nav className="text-sm text-slate-300">
        <a className="mr-4 hover:underline" href="#">Home</a>
        <a className="mr-4 hover:underline" href="#">Docs</a>
        <a className="hover:underline" href="#">About</a>
      </nav>
    </header>
  );
}

