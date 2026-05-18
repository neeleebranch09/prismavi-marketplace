export default function SearchPage() {
  // Mock data for avatars
  const avatars = [
    { id: 1, name: 'Flan', creator: 'GabSith', price: 20, rating: 5.0, reviews: 4 },
    { id: 2, name: 'Flan', creator: 'GabSith', price: 20, rating: 5.0, reviews: 4 },
    { id: 3, name: 'Flan', creator: 'GabSith', price: 20, rating: 5.0, reviews: 4 },
    { id: 4, name: 'Flan', creator: 'GabSith', price: 20, rating: 5.0, reviews: 4 },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-6">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4 flex-1">
          {/* Search Bar (Longer) */}
          <input
            type="text"
            placeholder="SEARCH"
            className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-full text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          
          {/* Filters Button */}
          <button className="px-4 py-2 bg-purple-600 rounded-full hover:bg-purple-700 font-bold">
            FILTERS
          </button>
        </div>

        {/* Right Side Circle Icons */}
        <div className="flex items-center space-x-3 ml-4">
          {/* Royal Blue Circle */}
          <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
            <span className="text-white font-bold">1</span>
          </div>
          
          {/* Purple Circle */}
          <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors">
            <span className="text-white font-bold">2</span>
          </div>
          
          {/* Pink Circle */}
          <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors">
            <span className="text-white font-bold">3</span>
          </div>
          
          {/* Orange Circle */}
          <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
            <span className="text-white font-bold">4</span>
          </div>
        </div>
      </div>

      {/* Sponsored Banner */}
      <div className="bg-purple-600 px-4 py-2 rounded-md inline-block mb-6">
        SPONSORED AVATARS
      </div>

      {/* Avatar Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {avatars.map((avatar) => (
          <div key={avatar.id} className="bg-gray-900 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
            {/* Avatar Image Placeholder */}
            <div className="h-48 bg-gray-800 flex items-center justify-center">
              <div className="text-gray-500">[Avatar Image]</div>
            </div>
            
            {/* Avatar Info */}
            <div className="p-4">
              <h3 className="font-bold text-lg">{avatar.name}</h3>
              <p className="text-gray-400 text-sm">@{avatar.creator}</p>
              
              <div className="flex items-center justify-between mt-2">
                <div className="text-yellow-400 font-bold">${avatar.price}</div>
                <div className="flex items-center space-x-1">
                  <span className="text-yellow-400">★</span>
                  <span className="text-gray-300 text-sm">{avatar.rating} ({avatar.reviews})</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}