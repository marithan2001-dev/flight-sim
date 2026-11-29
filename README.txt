Flight Simulator - offline copy

index.html is the start page (it asks for your passcode). The game itself is in game-data.js,
locked with your passcode. The other files let a phone install it as a home-screen app that
works with no internet.

On a computer: keep all the files together in one folder and double-click index.html.
To install it as a desktop app: open the web address (below) in Chrome or Edge, enter the
passcode, then click the install icon in the address bar (or menu > Install app). Safari on a
Mac: File > Add to Dock. The same game adapts itself: keyboard + mouse on a computer, touch on
a phone. Press H on a keyboard for all keys; MORE > DISPLAY changes size, graphics and frame rate.
Each device / install keeps its own settings and its own offline maps.

On iPhone / Android (one-time setup, needs internet):
 1. Put this folder on any web host that serves files over https
    (GitHub Pages, Netlify, Cloudflare Pages...). Upload all the files, not just index.html.
 2. Open the web address in Safari (Chrome on Android) and enter the passcode.
 3. Share > Add to Home Screen.
 4. Open it once from the home screen while you still have internet.
After that it plays in airplane mode.

UPDATING (each new zip):
 1. Upload all 8 files to the same repo, replacing the old ones.
 2. Wait 2-3 minutes for GitHub to publish (Actions tab: green tick).
 3. Open the app with internet. The start page shows "Version Bx" - check it matches.
    It downloads the new game once (progress bar), keeps it, and opens. After that it
    opens straight away, even offline. You can type the passcode while it downloads.
    If it still shows the old number, tap "Get the latest version".
The start screen inside the game shows the same "Build Bx" label.

Voice commands (MIC) need internet; the RADIO menu works offline.

Satellite maps: in the home-screen app, open the start screen (or MORE > MAPS) and tap
"Offline satellite maps". Download an area with internet on; it is then saved on the phone
and the ground uses it in airplane mode. Delete areas there to free space.
Imagery: Digital Earth Australia GeoMAD (Geoscience Australia, CC BY 4.0) or
Sentinel-2 cloudless 2016 by EOX IT Services GmbH (CC BY 4.0).
