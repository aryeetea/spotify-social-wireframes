import { Users, ChevronRight } from 'lucide-react';

interface SocialHomeScreenProps {
  onNavigate: (screen: string, roomData?: any) => void;
}

export function SocialHomeScreen({ onNavigate }: SocialHomeScreenProps) {
  const featuredRooms = [
    { id: 1, name: 'Indie Chill Vibes', listeners: 234, genre: 'Indie', isLive: true },
    { id: 2, name: 'Late Night Jazz', listeners: 89, genre: 'Jazz', isLive: true },
    { id: 3, name: 'Hip Hop Discussions', listeners: 456, genre: 'Hip Hop', isLive: true },
  ];

  const yourRooms = [
    { id: 4, name: 'Rock Classics', listeners: 12, genre: 'Rock', isLive: false },
    { id: 5, name: 'Electronic Beats', listeners: 67, genre: 'Electronic', isLive: true },
  ];

  return (
    <div className="flex flex-col h-full bg-black">
      {/* Header */}
      <div className="border-b border-zinc-800 bg-zinc-900 p-4">
        <h1 className="text-center text-white">Spotify Social</h1>
        <p className="text-center text-zinc-400 text-sm mt-1">Shared Listening Spaces</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">
        {/* Featured Live Rooms */}
        <section>
          <h2 className="mb-3 text-white">Featured Live Rooms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
            {featuredRooms.map((room) => (
              <div
                key={room.id}
                className="bg-zinc-900 border border-zinc-800 p-4 cursor-pointer hover:bg-zinc-800 transition-colors"
                onClick={() => onNavigate('liveRoom', room)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {room.isLive && (
                        <span className="text-xs bg-[#1DB954] text-black font-semibold px-2 py-0.5">LIVE</span>
                      )}
                      <span className="text-xs text-zinc-400">{room.genre}</span>
                    </div>
                    <h3 className="mb-1 text-white">{room.name}</h3>
                    <div className="flex items-center gap-1 text-zinc-400">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{room.listeners}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-zinc-600 flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Your Rooms */}
        <section>
          <h2 className="mb-3 text-white">Your Rooms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
            {yourRooms.map((room) => (
              <div
                key={room.id}
                className="bg-zinc-900 border border-zinc-800 p-4 cursor-pointer hover:bg-zinc-800 transition-colors"
                onClick={() => onNavigate('liveRoom', room)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {room.isLive && (
                        <span className="text-xs bg-[#1DB954] text-black font-semibold px-2 py-0.5">LIVE</span>
                      )}
                      <span className="text-xs text-zinc-400">{room.genre}</span>
                    </div>
                    <h3 className="mb-1 text-white">{room.name}</h3>
                    <div className="flex items-center gap-1 text-zinc-400">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{room.listeners}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-zinc-600 flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browse by Genre */}
        <section className="max-w-md mx-auto md:max-w-none">
          <button
            onClick={() => onNavigate('genreRooms')}
            className="w-full bg-[#1DB954] text-black font-semibold p-4 hover:bg-[#1ed760] transition-colors"
          >
            <span>Browse All Genres</span>
          </button>
        </section>
      </div>
    </div>
  );
}