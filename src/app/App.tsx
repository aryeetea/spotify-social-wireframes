import { useState } from 'react';
import { SocialHomeScreen } from './components/SocialHomeScreen';
import { GenreRoomsScreen } from './components/GenreRoomsScreen';
import { LiveRoomScreen } from './components/LiveRoomScreen';
import { DiscussionListenerScreen } from './components/DiscussionListenerScreen';
import { DiscussionSpeakerScreen } from './components/DiscussionSpeakerScreen';
import { KaraokeRoomScreen } from './components/KaraokeRoomScreen';
import { ScreenNavigation } from './components/ScreenNavigation';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [roomData, setRoomData] = useState<any>(null);

  const handleNavigate = (screen: string, data?: any) => {
    setCurrentScreen(screen);
    if (data) {
      setRoomData(data);
    }
  };

  return (
    <div className="size-full bg-zinc-950">
      {/* Responsive Container */}
      <div className="w-full h-full bg-black overflow-hidden">
        {/* Screen Content */}
        <div className="w-full h-full overflow-hidden">
          {currentScreen === 'home' && (
            <SocialHomeScreen onNavigate={handleNavigate} />
          )}
          {currentScreen === 'genreRooms' && (
            <GenreRoomsScreen onNavigate={handleNavigate} />
          )}
          {currentScreen === 'liveRoom' && (
            <LiveRoomScreen onNavigate={handleNavigate} roomData={roomData} />
          )}
          {currentScreen === 'discussionListener' && (
            <DiscussionListenerScreen onNavigate={handleNavigate} roomData={roomData} />
          )}
          {currentScreen === 'discussionSpeaker' && (
            <DiscussionSpeakerScreen onNavigate={handleNavigate} roomData={roomData} />
          )}
          {currentScreen === 'karaokeRoom' && (
            <KaraokeRoomScreen onNavigate={handleNavigate} roomData={roomData} />
          )}
        </div>

        {/* Navigation Controls - For prototype navigation */}
        <ScreenNavigation 
          currentScreen={currentScreen} 
          onNavigate={handleNavigate} 
        />
      </div>
    </div>
  );
}