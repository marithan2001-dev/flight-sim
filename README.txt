Flight Simulator - offline copy

index.html is the start page (it asks for your passcode). The game itself is in game-data.js,
locked with your passcode. The other files let a phone install it as a home-screen app that
works with no internet.

On a computer: keep all the files together in one folder and double-click index.html.
To install it as a desktop app: open the web address (below) in Chrome or Edge, enter the
passcode, then click the install icon in the address bar (or menu > Install app). Safari on a
Mac: File > Add to Dock. The same game adapts itself: keyboard + mouse on a computer, touch on
a phone. Press H on a keyboard for all keys; the pause menu > Display changes size, graphics and frame rate.
Each device / install keeps its own settings and its own offline maps.

On iPhone / Android (one-time setup, needs internet):
 1. Put this folder on any web host that serves files over https
    (GitHub Pages, Netlify, Cloudflare Pages...). Upload all the files, not just index.html.
 2. Open the web address in Safari (Chrome on Android) and enter the passcode.
 3. Share > Add to Home Screen.
 4. Open it once from the home screen while you still have internet.
After that it plays in airplane mode.

UPDATING (each new zip):
 1. Upload all the files in the folder to the same repo, replacing the old ones (the .glb files
    are the artist-made planes: they can stay the same between updates).
 2. Wait 2-3 minutes for GitHub to publish (Actions tab: green tick).
 3. Open the app with internet. The start page shows "Version Bx" - check it matches.
    It downloads the new game once (progress bar), keeps it, and opens. After that it
    opens straight away, even offline. You can type the passcode while it downloads.
    If it still shows the old number, tap "Get the latest version".
The start screen inside the game shows the same "Build Bx" label.

Voice commands (MIC) need internet; the RADIO menu works offline.

City packs: in the home-screen app, open the start screen (or the pause menu > City packs, or the
CITY button) and tap "City packs". Download a city with internet on. A pack saves the satellite
ground, real 3D buildings and trees, and (Sydney) sharp photos round the airport on the phone,
so they work in airplane mode. Delete packs there to free space. Packs can't be saved in the private preview link.
Map data and pictures used by City packs:
 - 3D buildings and parks: (c) OpenMapTiles (c) OpenStreetMap contributors, available under
   the Open Database License (https://www.openstreetmap.org/copyright). Map tiles by
   OpenFreeMap (https://openfreemap.org). Buildings with no height in the map get a typical height.
 - Satellite ground: Digital Earth Australia GeoMAD (Geoscience Australia, CC BY 4.0) or
   Sentinel-2 cloudless 2016 by EOX IT Services GmbH (CC BY 4.0).
 - Sydney airport photos: (c) Spatial Services, NSW Department of Customer Service
   (Creative Commons Attribution).

3D model credits (also in the game: pause menu > Credits). Each is licensed under
Creative Commons Attribution 4.0 (http://creativecommons.org/licenses/by/4.0/):
 - "AIRBUS A320 (Indonesian Presidential Livery)" by drcrazzie (https://skfb.ly/oOTFZ)
 - "Airbus A380(full interior hd)" by Raakesh.Madan (https://skfb.ly/orxOq)
 - "Concorde 3D Model" by thomas333 (https://skfb.ly/oMGGI)
 - "Pc12" by manilov.ap (https://skfb.ly/YXDX)
 Changes: original airline paint, titles, logos, flags and registrations removed; repainted in
 this game's invented airlines; the A380's cabin and flight deck left out; compressed for phones.
People (crew and your pilot), also Creative Commons Attribution 4.0:
 - "Captain" by PropShop(TM) (https://skfb.ly/puu7V)
 - "Navy Flight Attendant in Uniform" by restore50 (https://skfb.ly/pJTJL)
 Changes: simplified for phones, given a skeleton so they walk, sit and wave, and recoloured in
 the game (skin tones and uniforms in each invented airline's colours).
All airline names and paint schemes in the game are invented.
