// nf-loadingscreen by NOTFOUND STUDIOS - https://notfoundstudio.dev
// Everything you are meant to edit lives here.
const CONFIG = {
  name: 'notfound',          // text shown top left
  logo: '',                  // optional image next to the name, e.g. 'img/logo.png' (empty = text only)
  video: 'media/bg.mp4',     // .mp4 (H.264 + AAC) or .webm (VP9 + Opus). Its audio is the music
  music: '',                 // optional separate audio file, e.g. 'media/music.mp3'. Use it when the
                             // video has no audio track (the video is then muted). .mp3 / .ogg / .webm
  volume: 0.3,               // 0.0 - 1.0, start volume

  // Interface text (translate here)
  text: {
    loading: 'LOADING',
    ready: 'READY',
    soundOn: 'SOUND ON',
    soundOff: 'SOUND OFF',
    key: 'SPACE'
  }
};
