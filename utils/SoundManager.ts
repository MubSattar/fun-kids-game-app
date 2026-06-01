
class SoundManager {
  private static instance: SoundManager;
  private bgMusic: HTMLAudioElement | null = null;
  private isMuted: boolean = true; // Default to muted to follow browser policies

  private constructor() {
    // Upbeat, bouncy background music
    this.bgMusic = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3');
    this.bgMusic.loop = true;
    this.bgMusic.volume = 0.15;
  }

  public static getInstance(): SoundManager {
    if (!SoundManager.instance) {
      SoundManager.instance = new SoundManager();
    }
    return SoundManager.instance;
  }

  public playMusic() {
    if (!this.isMuted) {
      this.bgMusic?.play().catch(e => console.log("Music blocked until interaction"));
    }
  }

  public pauseMusic() {
    this.bgMusic?.pause();
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.pauseMusic();
    } else {
      this.playMusic();
    }
    return this.isMuted;
  }

  public playSound(type: 'correct' | 'wrong' | 'click' | 'win' | 'clapping') {
    if (this.isMuted) return;

    let url = '';
    switch (type) {
      case 'correct':
        url = 'https://actions.google.com/sounds/v1/cartoon/clime_up_the_ladder.ogg';
        break;
      case 'clapping':
        url = 'https://actions.google.com/sounds/v1/human/applause_moderate.ogg';
        break;
      case 'wrong':
        url = 'https://actions.google.com/sounds/v1/cartoon/boing.ogg';
        break;
      case 'click':
        url = 'https://actions.google.com/sounds/v1/ui/click_on.ogg';
        break;
      case 'win':
        url = 'https://actions.google.com/sounds/v1/cartoon/conga_drum_hit.ogg';
        break;
    }

    const audio = new Audio(url);
    audio.volume = 0.6;
    audio.play().catch(() => {});
  }
}

export const sounds = SoundManager.getInstance();
