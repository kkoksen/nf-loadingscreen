fx_version 'cerulean'
game 'gta5'

name 'nf-loadingscreen'
author 'NOTFOUND STUDIOS'
description 'Minimal loading screen: video background with its own audio, Space toggles sound. https://notfoundstudio.dev'
version '1.0.1'

loadscreen 'html/index.html'
loadscreen_manual_shutdown 'yes'

client_script 'client.lua'

files {
    'html/index.html',
    'html/style.css',
    'html/config.js',
    'html/app.js',
    'html/img/*.png',
    'html/fonts/*.woff2',
    'html/media/*'
}
