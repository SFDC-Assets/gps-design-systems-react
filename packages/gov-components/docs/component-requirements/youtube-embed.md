# YouTubeEmbed

## Overview
A privacy-respecting YouTube video embed using the facade pattern — shows a thumbnail and play button until the user explicitly clicks, then loads the YouTube iframe. Uses `youtube-nocookie.com` by default to prevent tracking before play. Replaces the `basicYouTubePlayer` LWC in the GOV_IDO_AI_TEST org. Sources: Netherlands NL Design System `youtube-video` component, Argentina Poncho `responsive-embed`.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `videoId` | `string` | Yes | — | YouTube video ID (the part after `?v=`) |
| `title` | `string` | Yes | — | Accessible title describing the video content |
| `startAt` | `number` | No | — | Start time in seconds |
| `privacyEnhanced` | `boolean` | No | `true` | Use `youtube-nocookie.com` domain |
| `autoPlayOnLoad` | `boolean` | No | `false` | Autoplay inside iframe after user clicks play |
| `ratio` | `'16x9' \| '4x3'` | No | `'16x9'` | Aspect ratio |
| `caption` | `string` | No | — | Visible caption below embed |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- **Before click (facade)**: thumbnail image (`https://img.youtube.com/vi/{videoId}/maxresdefault.jpg`) + centered play button overlay + title text
- **After click**: thumbnail replaced by YouTube `<iframe>` with autoplay enabled inside iframe
- Wrapped in `ResponsiveMedia` for aspect-ratio preservation
- Optional `caption` in `<figcaption>` below embed

### Inputs
- `videoId`: YouTube video identifier; used in thumbnail URL and iframe src
- `privacyEnhanced=true`: uses `https://www.youtube-nocookie.com/embed/{videoId}` URL
- `privacyEnhanced=false`: uses `https://www.youtube.com/embed/{videoId}` URL
- `startAt`: appended as `?start={seconds}` query param to iframe URL

### Events
- **`onPlay`** `() => void`: fired when user clicks the facade to load the iframe
- Standard iframe `<video>` events are not accessible from outside the iframe (YouTube limitation)

### Expected Reactions
- User clicks play button or thumbnail: facade replaced by iframe; `onPlay` fired
- Iframe loads: YouTube player appears at current `startAt` position; autoplays if `autoPlayOnLoad=true`

### Validation
- `videoId` must be a non-empty string matching YouTube's ID format (11 alphanumeric chars); log console.warn if format looks wrong
- `title` required for accessibility

### Accessibility
- Facade play button: `<button aria-label="Play video: {title}">` — includes video title so user knows what they'll play
- Thumbnail image: `alt=""` (decorative — button label provides context)
- After iframe loads: `<iframe title="{title}">` — required for YouTube iframe accessibility
- WCAG 1.2.3: for pre-recorded video with audio, captions must be available within YouTube itself
- WCAG 2.1.1: play button is keyboard operable; iframe controls are YouTube's responsibility
- Facade state: play button must have visible focus ring

### USWDS Conventions
- Root: `usa-youtube-embed`
- Facade: `usa-youtube-embed__facade`
- Play button: `usa-youtube-embed__play-btn usa-button`
- Thumbnail: `usa-youtube-embed__thumbnail` (background-image or `<img>`)

## Test Scenarios (Given/When/Then)

**Scenario: Facade shown before click**
- Given: `videoId="dQw4w9WgXcQ"`, `title="Introduction to Benefits"`
- When: rendered (no click)
- Then: thumbnail visible; play button visible; no `<iframe>` in DOM

**Scenario: Iframe loads on play click**
- Given: facade rendered; user clicks play button
- When: click fires
- Then: `<iframe>` appears with correct YouTube URL; thumbnail removed

**Scenario: Privacy-enhanced URL used by default**
- Given: no `privacyEnhanced` prop (default true)
- When: user clicks play
- Then: iframe `src` contains `youtube-nocookie.com`

**Scenario: Non-privacy URL when privacyEnhanced=false**
- Given: `privacyEnhanced={false}`
- When: user clicks play
- Then: iframe `src` contains `youtube.com` (not nocookie)

**Scenario: startAt param in iframe URL**
- Given: `startAt={120}`
- When: user clicks play
- Then: iframe URL contains `?start=120`

**Scenario: Play button aria-label includes title**
- Given: `title="City Council Meeting"`
- When: rendered
- Then: play button `aria-label="Play video: City Council Meeting"`

**Scenario: Iframe has title attribute**
- Given: title="Budget Presentation"
- When: user clicks play; iframe loads
- Then: `<iframe title="Budget Presentation">` in DOM

**Scenario: onPlay callback fires**
- Given: `onPlay` spy
- When: user clicks play button
- Then: `onPlay()` called once

**Scenario: Keyboard activates play**
- Given: facade; play button focused
- When: user presses Enter or Space
- Then: iframe loads; `onPlay` fires

## Edge Cases
- `videoId` is invalid: thumbnail 404 → broken image placeholder; iframe loads but YouTube shows error — document limitation
- `autoPlayOnLoad=true`: appends `?autoplay=1` to iframe URL; may be blocked by some browsers without interaction
- YouTube is blocked (corporate firewall): iframe loads but shows YouTube's error — component cannot detect this
