<div align="center">

# nf-loadingscreen

**A minimal FiveM loading screen. Your video, its own music, nothing else.**

Free and open source by [NOTFOUND STUDIOS](https://notfoundstudio.dev)

![Preview](docs/preview.png)

*Preview with a sample backdrop. In game, your video plays behind the interface.*

</div>

## Features

- **Your video is the background**, and its audio is the music. Drop in any `.mp4` or `.webm`.
- **Sound starts on**, **Space** toggles it. A small button in the corner works too.
- **Real progress.** The bar follows FiveM's `loadProgress` event, eased so it never jumps.
- **No flash at the end.** It stays up until the game's own loading screen ("Entering Story Mode") closes, then fades out together with the music.
- **Standalone and tiny.** No framework, no dependencies, no network requests, no build step.
- **One config file** for the name, logo, video, volume and every piece of text.

## Install

1. Download this repository and put the `nf-loadingscreen` folder in your `resources`.
2. Put your video in `html/media/` and set its file name in `html/config.js`.
3. Add this to your `server.cfg`:
   ```
   ensure nf-loadingscreen
   ```
4. Reconnect to your server. Make sure no other loading screen resource is running.

## Configuration

Everything lives in [`html/config.js`](html/config.js).

| Option | Description |
| --- | --- |
| `name` | Text shown top left |
| `logo` | Optional image next to the name (empty = text only) |
| `video` | `.mp4` (H.264 + AAC) or `.webm` (VP9 + Opus) |
| `music` | Optional separate audio file (`.mp3`, `.ogg` or `.webm`). The video is muted and this plays instead |
| `volume` | Start volume, `0.0` to `1.0` |
| `text` | All interface strings, translate them here |

### No sound?

Most often the video file has **no audio track**. Tools like `yt-dlp` download video and audio as two separate files, and the video-only one is silent. Either set `music` in `config.js` to the audio file, or merge them.

Otherwise the audio codec is probably unsupported (AC3, DTS or E-AC3 are common in downloaded videos). Re-encode the audio, the video stays untouched:

```
ffmpeg -i in.mp4 -c:v copy -c:a aac -b:a 192k -ac 2 bg.mp4
```

## Preview in a browser

Serve the `html/` folder with any static server and open `index.html?demo`. It runs fake progress, only for previewing.

## How it works

| File | Job |
| --- | --- |
| `fxmanifest.lua` | Registers the loading screen with manual shutdown |
| `client.lua` | Waits for the game's loading screen to close, tells the UI to fade out, then closes it |
| `html/` | The interface: `config.js` for settings, `app.js` for logic, `style.css` for looks |

## License

MIT with an attribution requirement: the **notfoundstudio.dev** credit on the loading screen has to stay visible. Read the full terms in [LICENSE](LICENSE).

Fonts: Plus Jakarta Sans and Grenze Gotisch, SIL OFL 1.1 ([`html/fonts/LICENSE`](html/fonts/LICENSE)).

---

<div align="center">

**DESIGN. BUILD. CREATE.** &nbsp;·&nbsp; [notfoundstudio.dev](https://notfoundstudio.dev)

</div>
