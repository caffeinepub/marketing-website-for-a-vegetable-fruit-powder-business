# Specification

## Summary
**Goal:** Render the header brand logo image as a circle (instead of a square) without affecting any other images.

**Planned changes:**
- Apply circular styling (e.g., `rounded-full` / `border-radius: 9999px`) only to the header logo `<img>` located at `/html[1]/body[1]/div[1]/div[1]/header[1]/div[1]/div[1]/button[1]/img[1]`.
- Ensure the logo remains properly sized and aligned with no distortion or overflow issues on mobile and desktop breakpoints.

**User-visible outcome:** The logo in the header brand button appears fully circular while all other images (including the footer logo) remain unchanged.
