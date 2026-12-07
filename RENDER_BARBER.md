# Render video "Tiang barber" di komputer Anda
1. Pasang Node.js LTS dan FFmpeg:
   - Windows: winget install OpenJS.NodeJS.LTS; winget install Gyan.FFmpeg
   - Mac: brew install node ffmpeg
2. Di folder code: npm install
3. Cek (harus PASS): set VIDEO=03_barber  lalu  npx tsx --tsconfig src/videos/03_barber/tsconfig.json src/engine/check/gates.ts
4. Render Full light, preview 540x960:
   Windows (cmd): set VIDEO=03_barber && set REMOTION_LOOK=full && npx remotion render src/index.ts Preview out/barber_full_v4.mp4 --concurrency=2
   Mac/Linux:     VIDEO=03_barber REMOTION_LOOK=full npx remotion render src/index.ts Preview out/barber_full_v4.mp4 --concurrency=2
   Lite: ganti full menjadi lite. Full HD: ganti Preview menjadi Video.
   Atau Mac: klik dua kali render.command.
Catatan: belum ada suara. Setelah Anda punya rekaman narasi, ganti timeline.ts dengan timeline.py (waktu kata asli).
