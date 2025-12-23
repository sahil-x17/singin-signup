# Custom Cursor Setup

To use your custom cursor image:

1. **Save your cursor image** as one of these formats in the `public` folder:
   - `cursor.png` (recommended - 24x24px or 32x32px, transparent background)
   - `cursor.svg` (already created as fallback)
   - `cursor.cur` (Windows cursor format)

2. **The cursor will automatically be applied** to all elements on the website.

3. **Current setup:**
   - The CSS references `/cursor.svg` and `/cursor.png`
   - If both exist, PNG will be used (better browser support)
   - The cursor hotspot is set to (4, 4) pixels from top-left

4. **Recommended cursor specifications:**
   - Size: 24x24px or 32x32px
   - Format: PNG with transparency
   - Hotspot: Top-left corner (4px, 4px)
   - Background: Transparent

The cursor styling is already configured in `src/pages/Auth.css`.

