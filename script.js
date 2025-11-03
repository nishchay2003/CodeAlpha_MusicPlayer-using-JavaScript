class MusicPlayer {
    constructor() {
        this.audio = document.getElementById('audio-player');
        this.playBtn = document.getElementById('play-btn');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.progress = document.getElementById('progress');
        this.progressBar = document.querySelector('.progress-bar');
        this.currentTime = document.getElementById('current-time');
        this.duration = document.getElementById('duration');
        this.volumeSlider = document.getElementById('volume-slider');
        this.songTitle = document.getElementById('song-title');
        this.artistName = document.getElementById('artist-name');
        this.albumImage = document.getElementById('album-image');
        this.playlist = document.getElementById('playlist');
        this.autoplayToggle = document.getElementById('autoplay-toggle');

        this.currentSongIndex = 0;
        this.isPlaying = false;

        // Sample playlist - replace with your own songs
        this.songs = [
            {
                title: "Dreamy Nights",
                artist: "Luna Eclipse",
                src: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
                image: "https://picsum.photos/200/200?random=1"
            },
            {
                title: "Electric Pulse",
                artist: "Neon Waves",
                src: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
                image: "https://picsum.photos/200/200?random=2"
            },
            {
                title: "Midnight Jazz",
                artist: "Blue Note Collective",
                src: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
                image: "https://picsum.photos/200/200?random=3"
            },
            {
                title: "Ocean Breeze",
                artist: "Coastal Sounds",
                src: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
                image: "https://picsum.photos/200/200?random=4"
            },
            {
                title: "Urban Rhythm",
                artist: "City Beats",
                src: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
                image: "https://picsum.photos/200/200?random=5"
            }
        ];

        this.init();
    }

    init() {
        this.loadSong(this.currentSongIndex);
        this.createPlaylist();
        this.bindEvents();
        this.audio.volume = 0.5;
    }

    bindEvents() {
        this.playBtn.addEventListener('click', () => this.togglePlay());
        this.prevBtn.addEventListener('click', () => this.prevSong());
        this.nextBtn.addEventListener('click', () => this.nextSong());
        this.progressBar.addEventListener('click', (e) => this.setProgress(e));
        this.volumeSlider.addEventListener('input', (e) => this.setVolume(e));
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('ended', () => this.handleSongEnd());
    }

    loadSong(index) {
        const song = this.songs[index];
        this.songTitle.textContent = song.title;
        this.artistName.textContent = song.artist;
        this.audio.src = song.src;
        this.albumImage.src = song.image;
        this.updatePlaylistActive();
    }

    createPlaylist() {
        this.playlist.innerHTML = '';
        this.songs.forEach((song, index) => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${song.title}</strong><br><small>${song.artist}</small>`;
            li.addEventListener('click', () => {
                this.currentSongIndex = index;
                this.loadSong(index);
                this.play();
            });
            this.playlist.appendChild(li);
        });
    }

    updatePlaylistActive() {
        const items = this.playlist.querySelectorAll('li');
        items.forEach((item, index) => {
            item.classList.toggle('active', index === this.currentSongIndex);
        });
    }

    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        this.audio.play();
        this.isPlaying = true;
        this.playBtn.textContent = '⏸';
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.playBtn.textContent = '▶';
    }

    prevSong() {
        this.currentSongIndex = this.currentSongIndex > 0 ? this.currentSongIndex - 1 : this.songs.length - 1;
        this.loadSong(this.currentSongIndex);
        if (this.isPlaying) this.play();
    }

    nextSong() {
        this.currentSongIndex = this.currentSongIndex < this.songs.length - 1 ? this.currentSongIndex + 1 : 0;
        this.loadSong(this.currentSongIndex);
        if (this.isPlaying) this.play();
    }

    setProgress(e) {
        const width = this.progressBar.clientWidth;
        const clickX = e.offsetX;
        const duration = this.audio.duration;
        this.audio.currentTime = (clickX / width) * duration;
    }

    updateProgress() {
        const { duration, currentTime } = this.audio;
        const progressPercent = (currentTime / duration) * 100;
        this.progress.style.width = `${progressPercent}%`;
        this.currentTime.textContent = this.formatTime(currentTime);
    }

    updateDuration() {
        this.duration.textContent = this.formatTime(this.audio.duration);
    }

    setVolume(e) {
        this.audio.volume = e.target.value / 100;
    }

    handleSongEnd() {
        if (this.autoplayToggle.checked) {
            this.nextSong();
        } else {
            this.pause();
        }
    }

    formatTime(time) {
        if (isNaN(time)) return '0:00';
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
}

// Initialize the music player when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new MusicPlayer();
});