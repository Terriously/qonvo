import demoAudio from "@/assets/demo.mp3.asset.json";

let audioInstance: HTMLAudioElement | null = null;

export const toggleAudio = () => {
  if (!audioInstance) {
    audioInstance = new Audio(demoAudio.url);
  }

  if (audioInstance.paused) {
    audioInstance.play().catch(error => {
      console.error('Error playing audio:', error);
    });
  } else {
    audioInstance.pause();
  }

  return !audioInstance.paused;
};

export const isAudioPlaying = () => {
  return audioInstance && !audioInstance.paused;
};
