-- nf-loadingscreen by NOTFOUND STUDIOS - https://notfoundstudio.dev
-- Keep the NUI up until the game's own loading screen (the "Entering Story Mode" bridge)
-- is closed by spawnmanager / your multicharacter, then fade out and close.
CreateThread(function()
    while not NetworkIsPlayerActive(PlayerId()) do Wait(100) end
    while GetIsLoadingScreenActive() do Wait(100) end
    SendLoadingScreenMessage(json.encode({ eventName = 'fadeOut' }))
    Wait(900)
    ShutdownLoadingScreenNui()
end)
