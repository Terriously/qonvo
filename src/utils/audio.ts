import demoAudio from "@/assets/demo.mp3.asset.json";
import homepageAudio from "@/assets/demo-homepage.wav.asset.json";

type DemoKey = "demo" | "homepage";

const audioInstances: Record<DemoKey, HTMLAudioElement | null> = {
  demo: null,
  homepage: null,
};

const toggleInstance = (key: DemoKey, url: string) => {
  if (!audioInstances[key]) {
    audioInstances[key] = new Audio(url);
  }

  const audio = audioInstances[key]!;

  if (audio.paused) {
    audio.play().catch(error => {
      console.error("Error playing audio:", error);
    });
  } else {
    audio.pause();
  }

  return !audio.paused;
};

export const toggleAudio = () => toggleInstance("demo", demoAudio.url);

export const toggleHomepageAudio = () => toggleInstance("homepage", homepageAudio.url);

export const isAudioPlaying = () =>
  Object.values(audioInstances).some(audio => audio && !audio.paused);
