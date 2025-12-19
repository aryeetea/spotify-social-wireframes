import { Users, ArrowLeft } from 'lucide-react';

interface GenreRoomsScreenProps {
  onNavigate: (screen: string, roomData?: any) => void;
}

export function GenreRoomsScreen({ onNavigate }: GenreRoomsScreenProps) {
  const genres = [
    {
      name: 'Rock',
      rooms: [
        { id: 1, name: 'Classic Rock Replay', listeners: 145, isLive: true, activity: 'Listening' },
        { id: 2, name: 'Alternative Rock Chat', listeners: 67, isLive: true, activity: 'Discussion' },
        { id: 3, name: 'Metal Monday', listeners: 89, isLive: false, activity: 'Listening' },
      ],
    },
    {
      name: 'Pop',
      rooms: [
        { id: 4, name: 'Pop Hits Karaoke', listeners: 234, isLive: true, activity: 'Karaoke' },
        { id: 5, name: '2000s Pop Party', listeners: 178, isLive: true, activity: 'Listening' },
      ],
    },
    {
      name: 'Jazz',
      rooms: [
        { id: 6, name: 'Late Night Jazz', listeners: 56, isLive: true, activity: 'Listening' },
        { id: 7, name: 'Jazz Theory Talk', listeners: 23, isLive: true, activity: 'Discussion' },
      ],
    },
    {
      name: 'Electronic',
      rooms: [
        { id: 8, name: 'Techno Underground', listeners: 312, isLive: true, activity: 'Listening' },
        { id: 9, name: 'House Music Friday', listeners: 198, isLive: false, activity: 'Listening' },
      ],
    },
  ];

  const handleRoomClick = (room: any) => {
    if (room.activity === 'Karaoke') {
      onNavigate('karaokeRoom', room);
    } else if (room.activity === 'Discussion') {
      onNavigate('discussionListener', room);
    } else {
      onNavigate('liveRoom', room);
    }
  };

  return (
    <div className="flex flex-col h-full bg-black">
      {/* Header */}
      <div className="border-b border-zinc-800 bg-zinc-900 p-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="p-1 hover:bg-zinc-800 text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-white">Browse Rooms by Genre</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">
        {genres.map((genre) => (
          <section key={genre.name}>
            <h2 className="mb-3 text-white">{genre.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
              {genre.rooms.map((room) => (
                <div
                  key={room.id}
                  className="bg-zinc-900 border border-zinc-800 p-4 cursor-pointer hover:bg-zinc-800 transition-colors"
                  onClick={() => handleRoomClick(room)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {room.isLive && (
                        <span className="text-xs bg-[#1DB954] text-black font-semibold px-2 py-0.5">LIVE</span>
                      )}
                      <span className="text-xs border border-zinc-700 px-2 py-0.5 text-zinc-400">
                        {room.activity}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-zinc-400">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{room.listeners}</span>
                    </div>
                  </div>
                  <h3 className="text-white">{room.name}</h3>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}