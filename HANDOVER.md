# ORION IT SOLUTIONS handover

The homepage uses the existing Orion sections, navigation and widgets in normal page flow. The room artwork is decorative and follows the visible section. The full-screen panorama is an optional test view.

## Room artwork and hotspots

- Replace the room JPEG in public/images/rooms/ using the same lowercase filename. Commit and push to the GitHub branch connected to Vercel to trigger a redeploy.
- Open the preview with ?pano-preview&debug. Click the artwork and use Copy to copy the yaw and pitch into the room's hotspots in src/haunted/rooms.ts. Confirm the hotspot is reachable on keyboard and visible at the intended viewport sizes.
- For a full 2:1 equirectangular panorama, replace the matching room JPEG and set fullSphere to true in rooms.ts. Review its entry yaw and yaw/pitch limits in the test view.
- The experimental journey accepts public/video/walkthrough.mp4. Use 8–10 seconds, 1280 × 720, H.264, no audio and a short keyframe interval for seeking. The normal homepage uses still room artwork. An optional ambient recording belongs at public/audio/ambient.mp3. Add opt-in playback before exposing it to users.

## Post-deploy checklist

- Open the production root and confirm the Orion logo, hero CTA buttons, Projects, Founder, Credentials, Pricing and Contact are reachable in normal page flow.
- Confirm all ten projects, their existing live links where provided, the founder portrait, and the One Million Prompters certificate.
- Check the dedicated AI Voice Agents route plus Hazel, chat and WhatsApp. Verify configured live services using approved test accounts.
- Check narrow, landscape and desktop viewports, reduced motion, keyboard focus, and missing artwork fallback.
- Run npm run build, preview dist, and confirm the six JPEGs and the generated route HTML are present before deploying.

## Cinematic flight update — 2026-12-11
- Added scroll-guided camera translation, yaw sweep, pitch descent and gentle lens movement to the existing panorama renderer; immersive drag mode releases the flight path.
- Added FlightAtmosphere.ts: 24 mobile / 64 desktop depth-positioned dust particles and one slow distant apparition per interior room visit. Reuses the panorama renderer; disposal and hidden-tab pause follow its existing lifecycle.
- Added static red/teal grading, vignette and immersive letterboxing. Replaced hero SVG claws with a generated, transparent WebP hand; imagery lazy-loads and decorative movement pauses off-screen / in hidden tabs.
- Reduced motion keeps static room imagery and disables hand motion. Existing projects, branding, contacts and widget functionality unchanged.
- Build and typecheck passed; SEO output and local HTTP checks passed. Browser verified one panorama canvas, both loaded hand assets, working explore/return mode and no captured console errors.
- This is a restrained real-time drone-style move within panoramic imagery, not filmed aerial video or a fully modelled mansion. Six existing images remain partial panoramas.
- Local preview http://127.0.0.1:4173/#home ; use EXPLORE THE ROOM to inspect the scene without content panels. Not deployed remotely.
