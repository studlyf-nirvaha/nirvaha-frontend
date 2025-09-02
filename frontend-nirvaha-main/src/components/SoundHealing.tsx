import React, { useState } from 'react';
import { Play, Pause, Music, Volume2, Leaf, X } from 'lucide-react';

const soundSections = [
  {
    title: 'Healing Frequencies',
    description: 'Relaxing tones for mind and body healing.',
    sounds: [
      { name: '432Hz Healing', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', icon: <Music className="h-6 w-6 text-teal-500" /> },
      { name: '528Hz Miracle Tone', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', icon: <Music className="h-6 w-6 text-green-500" /> },
      { name: '639Hz Connection', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', icon: <Music className="h-6 w-6 text-purple-500" /> },
    ]
  },
  {
    title: 'Binaural Beats',
    description: 'Brainwave music for focus and meditation.',
    sounds: [
      { name: 'Alpha Waves', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', icon: <Volume2 className="h-6 w-6 text-blue-500" /> },
      { name: 'Theta Waves', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', icon: <Volume2 className="h-6 w-6 text-indigo-500" /> },
      { name: 'Delta Waves', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', icon: <Volume2 className="h-6 w-6 text-pink-500" /> },
    ]
  },
  {
    title: 'Nature Sounds',
    description: 'Calming sounds from nature.',
    sounds: [
      { name: 'Rainforest', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', icon: <Leaf className="h-6 w-6 text-green-500" /> },
      { name: 'Ocean Waves', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', icon: <Volume2 className="h-6 w-6 text-blue-400" /> },
      { name: 'Mountain Breeze', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', icon: <Leaf className="h-6 w-6 text-teal-400" /> },
    ]
  }
];


const SoundHealing = () => {
  const [dialogOpen, setDialogOpen] = useState<number | null>(null); // section index
  const [current, setCurrent] = useState<{ section: number; sound: number } | null>(null);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playSound = (sectionIdx: number, soundIdx: number) => {
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    const newAudio = new window.Audio(soundSections[sectionIdx].sounds[soundIdx].src);
    newAudio.play();
    setAudio(newAudio);
    setCurrent({ section: sectionIdx, sound: soundIdx });
    setIsPlaying(true);
    newAudio.onended = () => setIsPlaying(false);
  };

  const pauseSound = () => {
    if (audio) {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const closeDialog = () => {
    setDialogOpen(null);
    if (audio) {
      audio.pause();
      setIsPlaying(false);
    }
    setCurrent(null);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-200 via-white to-purple-200 px-4 py-12 pt-24">
      <div className="w-full max-w-4xl bg-white/80 rounded-3xl shadow-2xl p-8 md:p-12 flex flex-col items-center relative overflow-hidden min-h-[600px] border border-teal-100 z-10 backdrop-blur-xl">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 text-center">Sound Healing</h1>
        <p className="text-lg text-gray-600 mb-8 text-center max-w-md">
          Listen to healing frequencies and soundscapes. Let the vibrations restore your balance.
        </p>
        <div className="flex flex-col md:flex-row gap-8 w-full justify-center items-center">
          {soundSections.map((section, idx) => (
            <div
              key={section.title}
              className="flex flex-col items-center justify-center bg-gradient-to-br from-teal-100 to-purple-100 border-2 border-teal-200 rounded-3xl shadow-2xl p-16 w-[28rem] h-[28rem] cursor-pointer hover:scale-105 transition-transform"
              onClick={() => setDialogOpen(idx)}
            >
              <div className="mb-6 scale-125">{section.sounds[0].icon}</div>
              <h2 className="text-2xl font-bold text-teal-700 mb-3">{section.title}</h2>
              <p className="text-gray-600 text-center text-base mb-2">{section.description}</p>
              <p className="text-gray-600 text-center text-lg">{section.sounds.length} sounds</p>
              <button className="mt-6 bg-gradient-to-r from-teal-500 to-purple-500 text-white px-6 py-3 rounded-full font-semibold shadow hover:from-teal-600 hover:to-purple-600 transition text-lg">Open</button>
            </div>
          ))}
        </div>

        {/* Dialog/modal for sound list */}
        {dialogOpen !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg relative animate-fadeIn">
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
                onClick={closeDialog}
                aria-label="Close"
              >
                <X className="h-6 w-6" />
              </button>
              <h2 className="text-2xl font-bold text-teal-700 mb-6 text-center">{soundSections[dialogOpen].title}</h2>
              <div className="flex flex-col gap-6">
                {soundSections[dialogOpen].sounds.map((sound, soundIdx) => (
                  <div key={sound.name} className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${current && current.section === dialogOpen && current.sound === soundIdx && isPlaying ? 'border-teal-500 bg-teal-50' : 'border-gray-200 bg-white hover:border-teal-300'}`}>
                    {sound.icon}
                    <span className="flex-1 font-medium">{sound.name}</span>
                    {isPlaying && current && current.section === dialogOpen && current.sound === soundIdx ? (
                      <button onClick={pauseSound} className="bg-yellow-400 text-white px-4 py-2 rounded-full font-medium flex items-center gap-2 shadow hover:bg-yellow-500 transition">
                        <Pause className="h-5 w-5" /> Pause
                      </button>
                    ) : (
                      <button onClick={() => playSound(dialogOpen, soundIdx)} className="bg-gradient-to-r from-teal-500 to-purple-500 text-white px-4 py-2 rounded-full font-medium flex items-center gap-2 shadow hover:from-teal-600 hover:to-purple-600 transition">
                        <Play className="h-5 w-5" /> Play
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SoundHealing; 