interface ScreenNavigationProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
}

export function ScreenNavigation({ currentScreen, onNavigate }: ScreenNavigationProps) {
  const screens = [
    { id: 'home', label: 'Home' },
    { id: 'genreRooms', label: 'Genres' },
    { id: 'liveRoom', label: 'Live' },
    { id: 'discussionListener', label: 'Disc (L)' },
    { id: 'discussionSpeaker', label: 'Disc (S)' },
    { id: 'karaokeRoom', label: 'Karaoke' },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 bg-zinc-900 border-2 border-zinc-700 rounded-t-lg p-2 shadow-lg z-50 max-w-full overflow-x-auto">
      <div className="text-xs text-zinc-400 mb-2 text-center">Screen Navigation</div>
      <div className="flex gap-1 flex-wrap justify-center">
        {screens.map((screen) => (
          <button
            key={screen.id}
            onClick={() => onNavigate(screen.id)}
            className={`px-2 py-1 text-xs border transition-colors whitespace-nowrap ${
              currentScreen === screen.id
                ? 'bg-[#1DB954] text-black border-[#1ed760] font-semibold'
                : 'bg-zinc-800 text-white border-zinc-700 hover:bg-zinc-700'
            }`}
          >
            {screen.label}
          </button>
        ))}
      </div>
    </div>
  );
}