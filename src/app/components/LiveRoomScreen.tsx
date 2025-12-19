import { ArrowLeft, Play, Users } from 'lucide-react';

interface LiveRoomScreenProps {
  onNavigate: (screen: string) => void;
  roomData: any;
}

export function LiveRoomScreen({ onNavigate, roomData }: LiveRoomScreenProps) {
  const listeners = [
    { id: 1, name: 'User A', color: 'bg-zinc-700' },
    { id: 2, name: 'User B', color: 'bg-zinc-600' },
    { id: 3, name: 'User C', color: 'bg-zinc-500' },
    { id: 4, name: 'User D', color: 'bg-zinc-700' },
    { id: 5, name: 'User E', color: 'bg-zinc-600' },
    { id: 6, name: 'User F', color: 'bg-zinc-500' },
    { id: 7, name: 'User G', color: 'bg-zinc-700' },
    { id: 8, name: 'User H', color: 'bg-zinc-600' },
  ];

  return (
    <div className="flex flex-col h-full bg-black">
      {/* Header */}
      <div className="border-b border-zinc-800 bg-zinc-900 p-4">
        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={() => onNavigate('home')}
            className="p-1 hover:bg-zinc-800 text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-white">{roomData?.name || 'Live Room'}</h1>
            <div className="flex items-center gap-1 text-zinc-400 mt-1">
              <Users className="w-4 h-4" />
              <span className="text-sm">{roomData?.listeners || 0} listening</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-4 sm:p-6 md:p-8">
        {/* Now Playing Section */}
        <div className="bg-zinc-900 border border-zinc-800 p-4 mb-6 max-w-2xl mx-auto w-full">
          <div className="text-xs text-[#1DB954] mb-2">NOW PLAYING</div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-zinc-800 flex items-center justify-center flex-shrink-0">
              <Play className="w-6 h-6 sm:w-8 sm:h-8 text-[#1DB954]" />
            </div>
            <div>
              <h3 className="text-white">Song Title</h3>
              <p className="text-sm text-zinc-400">Artist Name</p>
            </div>
          </div>
          <div className="mt-3 h-1 bg-zinc-800">
            <div className="h-full w-1/3 bg-[#1DB954]"></div>
          </div>
          <div className="flex justify-between text-xs text-zinc-400 mt-1">
            <span>1:23</span>
            <span>3:45</span>
          </div>
        </div>

        {/* Listeners Grid */}
        <div className="flex-1 max-w-4xl mx-auto w-full">
          <div className="text-xs text-zinc-400 mb-3">LISTENERS IN ROOM</div>
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {listeners.map((listener) => (
              <div key={listener.id} className="flex flex-col items-center">
                <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full ${listener.color} mb-2`}></div>
                <span className="text-xs text-center text-zinc-400">{listener.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-6 space-y-2 max-w-md mx-auto w-full">
          <button className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 hover:bg-zinc-800 transition-colors">
            Leave Room
          </button>
        </div>
      </div>
    </div>
  );
}