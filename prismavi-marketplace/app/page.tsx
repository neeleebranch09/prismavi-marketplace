import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* The Smaller, Breathing Glow Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 rounded-full blur-[80px] opacity-70 animate-pulse"></div>
        <div className="absolute w-[350px] h-[350px] bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 rounded-full blur-[70px] opacity-70 animate-pulse" style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
      </div>

      <div className="relative z-10 text-center space-y-8 max-w-2xl px-4">
        {/* Updated Welcome Banner */}
        <div className="inline-block bg-gradient-to-r from-blue-900 via-purple-600 via-pink-500 to-orange-500 rounded-full px-8 py-4 text-sm font-bold tracking-wider uppercase shadow-lg shadow-purple-500/50">
          The Safe & Simple VRChat Avatar Marketplace
        </div>

        {/* Main Title - White and Thinner */}
        <h1 className="text-7xl md:text-8xl font-light tracking-wide leading-tight">
          <span className="text-white">
            Prismavi
          </span>
        </h1>

        {/* Updated Explore Button */}
        <Link 
          href="/search" 
          className="inline-block bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.5)] transition-all duration-300"
        >
          EXPLORE MARKETPLACE
        </Link>
      </div>
    </div>
  );
}