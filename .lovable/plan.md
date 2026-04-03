

## Plan: Embed YouTube Video with Glowing Border

### What
Embed the YouTube video (https://youtu.be/4hn5sVNsHrc) just above the "Why Staffing Agencies Struggle to Find Clients" section, with autoplay and a glowing animated border effect.

### Technical Details

**No embed code needed** — I can construct the iframe URL directly. The video ID is `4hn5sVNsHrc`.

**Implementation:**

1. **Add YouTube iframe** above the "Why Staffing Agencies Struggle" section (~line 264 in `Index.tsx`):
   - Use `https://www.youtube.com/embed/4hn5sVNsHrc?autoplay=1&mute=1&loop=1&playlist=4hn5sVNsHrc` (autoplay requires muted in modern browsers)
   - Wrap in a centered container with max-width and 16:9 aspect ratio

2. **Glowing border effect** — wrap the iframe in a container with:
   - A CSS animated gradient border glow (using a pseudo-element or box-shadow animation)
   - Colors matching the site's aesthetic (blue/purple tones from the existing design)
   - Add a `@keyframes glow` animation in `src/index.css`

3. **Structure:**
   ```text
   [Logo Marquee Section]
   [NEW: YouTube Video with Glowing Border]
   [Why Staffing Agencies Struggle Section]
   ```

### Note on Autoplay
YouTube autoplay only works when the video is **muted** (browser policy). The video will autoplay muted — viewers can unmute manually via the YouTube player controls.

