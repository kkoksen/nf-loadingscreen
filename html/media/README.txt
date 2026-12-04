Put your background video here and set its name in ../config.js (CONFIG.video).
The video's own audio is the music.

Supported: .mp4 (H.264 video + AAC audio) or .webm (VP9 + Opus).
If you hear no sound, the audio codec is probably unsupported (AC3 / DTS / E-AC3). Re-encode:
  ffmpeg -i in.mp4 -c:v copy -c:a aac -b:a 192k -ac 2 bg.mp4
