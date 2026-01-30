/**
 * Audio Manager
 * Handles game audio and music
 */
class AudioManager {
    constructor() {
        this.sounds = new Map();
        this.music = new Map();
        this.currentMusic = null;
        this.musicVolume = 0.5;
        this.soundVolume = 0.7;
        this.muted = false;
    }
    
    loadSound(name, path) {
        const audio = new Audio(path);
        audio.volume = this.soundVolume;
        this.sounds.set(name, audio);
    }
    
    loadMusic(name, path) {
        const audio = new Audio(path);
        audio.volume = this.musicVolume;
        audio.loop = true;
        this.music.set(name, audio);
    }
    
    playSound(name) {
        if (this.muted) return;
        
        const sound = this.sounds.get(name);
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(e => console.log('Audio play failed:', e));
        }
    }
    
    playMusic(name) {
        if (this.muted) return;
        
        // Stop current music
        if (this.currentMusic) {
            this.currentMusic.pause();
            this.currentMusic.currentTime = 0;
        }
        
        // Play new music
        const music = this.music.get(name);
        if (music) {
            this.currentMusic = music;
            music.play().catch(e => console.log('Music play failed:', e));
        }
    }
    
    stopMusic() {
        if (this.currentMusic) {
            this.currentMusic.pause();
            this.currentMusic.currentTime = 0;
            this.currentMusic = null;
        }
    }
    
    setMusicVolume(volume) {
        this.musicVolume = Math.max(0, Math.min(1, volume));
        this.music.forEach(music => {
            music.volume = this.musicVolume;
        });
    }
    
    setSoundVolume(volume) {
        this.soundVolume = Math.max(0, Math.min(1, volume));
        this.sounds.forEach(sound => {
            sound.volume = this.soundVolume;
        });
    }
    
    toggleMute() {
        this.muted = !this.muted;
        
        if (this.muted && this.currentMusic) {
            this.currentMusic.pause();
        } else if (!this.muted && this.currentMusic) {
            this.currentMusic.play();
        }
    }
}
