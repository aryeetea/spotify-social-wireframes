import { ArrowLeft, Users, Mic, MicOff, LogOut, Check, X } from 'lucide-react';
import { useState } from 'react';

interface DiscussionSpeakerScreenProps {
  onNavigate: (screen: string) => void;
  roomData: any;
}

export function DiscussionSpeakerScreen({ onNavigate, roomData }: DiscussionSpeakerScreenProps) {
  const [isMuted, setIsMuted] = useState(false);

  const speakers = [
    { id: 1, name: 'You', color: 'bg-[#1DB954]', isSpeaking: !isMuted },
    { id: 2, name: 'Speaker 2', color: 'bg-zinc-600', isSpeaking: false },
    { id: 3, name: 'Speaker 3', color: 'bg-zinc-600', isSpeaking: false },
  ];

  const listeners = [
    { id: 4, name: 'Listener A', color: 'bg-zinc-700' },
    { id: 5, name: 'Listener B', color: 'bg-zinc-700' },
    { id: 6, name: 'Listener C', color: 'bg-zinc-700' },
    { id: 7, name: 'Listener D', color: 'bg-zinc-700' },
    { id: 8, name: 'Listener E', color: 'bg-zinc-700' },
  ];

  const speakRequests = [
    { id: 1, name: 'Listener B' },
    { id: 2, name: 'Listener E' },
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
            <h1 className="text-white">{roomData?.name || 'Discussion Room'}</h1>
            <div className="flex items-center gap-1 text-zinc-400 mt-1">
              <Users className="w-4 h-4" />
              <span className="text-sm">{roomData?.listeners || 0} in room</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-4 sm:p-6 md:p-8 overflow-y-auto">
        {/* Topic */}
        <div className="bg-zinc-900 border border-zinc-800 p-3 mb-4 max-w-2xl mx-auto w-full">
          <div className="text-xs text-[#1DB954] mb-1">TOPIC</div>
          <p className="text-sm text-white">Discussing favorite albums of the year</p>
        </div>

        {/* Speakers Section */}
        <div className="mb-4 max-w-3xl mx-auto w-full">
          <div className="text-xs text-zinc-400 mb-3">SPEAKERS ({speakers.length})</div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
            {speakers.map((speaker) => (
              <div key={speaker.id} className="flex flex-col items-center">
                <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full ${speaker.color} mb-2 relative`}>
                  {speaker.isSpeaking && (
                    <div className="absolute inset-0 rounded-full border-2 border-[#1DB954] animate-pulse"></div>
                  )}
                  {speaker.name === 'You' && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-black border-2 border-[#1DB954] rounded-full flex items-center justify-center">
                      {isMuted ? (
                        <MicOff className="w-3 h-3 text-white" />
                      ) : (
                        <Mic className="w-3 h-3 text-white" />
                      )}
                    </div>
                  )}
                </div>
                <span className="text-xs text-center font-semibold text-white">{speaker.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Role Label */}
        <div className="bg-[#1DB954] text-black border-2 border-[#1ed760] p-2 mb-4 max-w-md mx-auto w-full">
          <p className="text-xs text-center font-semibold">You are a SPEAKER - Microphone controls enabled</p>
        </div>

        {/* Speaker Controls */}
        <div className="space-y-2 mb-4 max-w-md mx-auto w-full">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`w-full border-2 p-3 flex items-center justify-center gap-2 font-semibold transition-colors ${
              isMuted
                ? 'bg-zinc-900 text-white border-zinc-700 hover:bg-zinc-800'
                : 'bg-[#1DB954] text-black border-[#1ed760] hover:bg-[#1ed760]'
            }`}
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            <span>{isMuted ? 'Unmute Mic' : 'Mute Mic'}</span>
          </button>
          <button className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2">
            <LogOut className="w-5 h-5" />
            <span>Leave Stage</span>
          </button>
        </div>

        {/* Speak Requests Panel */}
        <div className="bg-zinc-900 border border-zinc-800 p-4 mb-4 max-w-2xl mx-auto w-full">
          <div className="text-xs text-[#1DB954] mb-3">
            REQUESTS TO SPEAK ({speakRequests.length})
          </div>
          {speakRequests.length > 0 ? (
            <div className="space-y-2">
              {speakRequests.map((request) => (
                <div
                  key={request.id}
                  className="border border-zinc-700 bg-zinc-800 p-3 flex items-center justify-between"
                >
                  <span className="text-sm text-white">{request.name}</span>
                  <div className="flex gap-2">
                    <button className="p-2 bg-[#1DB954] text-black hover:bg-[#1ed760] transition-colors">
                      <Check className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-zinc-700 text-white border border-zinc-600 hover:bg-zinc-600 transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-zinc-500 text-center py-4">No pending requests</p>
          )}
        </div>

        {/* Listeners Section */}
        <div className="flex-1 max-w-4xl mx-auto w-full">
          <div className="text-xs text-zinc-400 mb-3">LISTENERS ({listeners.length})</div>
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {listeners.map((listener) => (
              <div key={listener.id} className="flex flex-col items-center">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${listener.color} mb-2`}></div>
                <span className="text-xs text-center text-zinc-400">{listener.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Leave Room */}
        <button className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 hover:bg-zinc-800 transition-colors mt-4 max-w-md mx-auto">
          Leave Room
        </button>
      </div>
    </div>
  );
}