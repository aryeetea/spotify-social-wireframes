import { ArrowLeft, Users, Music, Mic } from 'lucide-react';

interface KaraokeRoomScreenProps {
  onNavigate: (screen: string) => void;
  roomData: any;
}

export function KaraokeRoomScreen({ onNavigate, roomData }: KaraokeRoomScreenProps) {
  const currentSinger = { id: 1, name: 'Singer A', color: 'bg-[#1DB954]' };
  
  const queue = [
    { id: 2, name: 'Singer B', song: 'Bohemian Rhapsody' },
    { id: 3, name: 'Singer C', song: 'Wonderwall' },
    { id: 4, name: 'You', song: 'Sweet Child O Mine' },
  ];

  const listeners = [
    { id: 5, name: 'Listener A', color: 'bg-zinc-700' },
    { id: 6, name: 'Listener B', color: 'bg-zinc-700' },
    { id: 7, name: 'Listener C', color: 'bg-zinc-700' },
    { id: 8, name: 'Listener D', color: 'bg-zinc-700' },
    { id: 9, name: 'Listener E', color: 'bg-zinc-700' },
    { id: 10, name: 'Listener F', color: 'bg-zinc-700' },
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
            <h1 className="text-white">{roomData?.name || 'Karaoke Room'}</h1>
            <div className="flex items-center gap-1 text-zinc-400 mt-1">
              <Users className="w-4 h-4" />
              <span className="text-sm">{roomData?.listeners || 0} in room</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-4 sm:p-6 md:p-8 overflow-y-auto">
        {/* Current Singer */}
        <div className="bg-zinc-900 border border-zinc-800 p-4 mb-4 max-w-3xl mx-auto w-full">
          <div className="text-xs text-[#1DB954] mb-3">NOW SINGING</div>
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full ${currentSinger.color} relative flex-shrink-0`}>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-black border-2 border-[#1DB954] rounded-full flex items-center justify-center">
                <Mic className="w-3 h-3 text-white" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white">{currentSinger.name}</h3>
              <div className="flex items-center gap-2 text-zinc-400 text-sm mt-1">
                <Music className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">Don't Stop Believin'</span>
              </div>
            </div>
          </div>

          {/* Lyrics Area */}
          <div className="bg-zinc-800 border border-zinc-700 p-4 min-h-[120px]">
            <div className="text-xs text-[#1DB954] mb-2">LYRICS</div>
            <div className="space-y-2 text-sm text-zinc-400">
              <p>Just a small town girl</p>
              <p>Livin' in a lonely world</p>
              <p className="text-white">She took the midnight train goin' anywhere</p>
              <p className="text-zinc-600">Just a city boy</p>
              <p className="text-zinc-600">Born and raised in South Detroit</p>
            </div>
          </div>

          {/* Progress */}
          <div className="mt-3 h-1 bg-zinc-800">
            <div className="h-full w-1/2 bg-[#1DB954]"></div>
          </div>
          <div className="flex justify-between text-xs text-zinc-400 mt-1">
            <span>2:15</span>
            <span>4:30</span>
          </div>
        </div>

        {/* Queue */}
        <div className="bg-zinc-900 border border-zinc-800 p-4 mb-4 max-w-3xl mx-auto w-full">
          <div className="text-xs text-[#1DB954] mb-3">UP NEXT ({queue.length})</div>
          <div className="space-y-2">
            {queue.map((item, index) => (
              <div key={item.id} className="border border-zinc-700 bg-zinc-800 p-3">
                <div className="flex items-start gap-3">
                  <span className="text-xs text-zinc-500 mt-1">{index + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-white">{item.name}</span>
                      {item.name === 'You' && (
                        <span className="text-xs bg-[#1DB954] text-black font-semibold px-2 py-0.5">YOU</span>
                      )}
                    </div>
                    <p className="text-sm text-zinc-400 mt-1 truncate">{item.song}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Listeners */}
        <div className="mb-4 max-w-4xl mx-auto w-full">
          <div className="text-xs text-zinc-400 mb-3">LISTENERS ({listeners.length})</div>
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {listeners.map((listener) => (
              <div key={listener.id} className="flex flex-col items-center">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${listener.color} mb-2`}></div>
                <span className="text-xs text-center text-zinc-400 truncate w-full">{listener.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2 max-w-md mx-auto w-full">
          <button className="w-full bg-[#1DB954] text-black font-semibold p-3 hover:bg-[#1ed760] transition-colors">
            Join Queue
          </button>
          <button className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 hover:bg-zinc-800 transition-colors">
            Leave Room
          </button>
        </div>
      </div>
    </div>
  );
}