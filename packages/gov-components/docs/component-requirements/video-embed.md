# VideoEmbed

## Overview
An accessible HTML5 video player wrapper with built-in responsive sizing via `ResponsiveMedia`. Provides a consistent API for embedding MP4/WebM videos with optional captions and proper accessibility attributes. Replaces the `basicMp4Player` LWC in the GOV_IDO_AI_TEST org. Sources: Netherlands NL Design System `video` component, Argentina Poncho.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `src` | `string \| VideoSource[]` | Yes | — | Video file URL, or array of sources for multiple formats |
| `title` | `string` | Yes | — | Accessible title for the video (screen readers) |
| `poster` | `string` | No | — | Thumbnail image shown before playback |
| `tracks` | `VideoTrack[]` | No | — | Caption/subtitle tracks (VTT files) |
| `controls` | `boolean` | No | `true` | Show native browser controls |
| `autoPlay` | `boolean` | No | `false` | Autoplay on load (muted required for autoplay) |
| `muted` | `boolean` | No | `false` | Mute audio |
| `loop` | `boolean` | No | `false` | Loop playback |
| `ratio` | `'16x9' \| '4x3' \| '3x2'` | No | `'16x9'` | Aspect ratio passed to ResponsiveMedia |
| `caption` | `string` | No | — | Optional visible caption below video (uses Figure pattern) |
| `className` | `string` | No | — | Additional CSS classes |

### VideoSource type
```ts
{ src: string; type: 'video/mp4' | 'video/webm' | 'video/ogg' }
```

### VideoTrack type
```ts
{ src: string; kind: 'captions' | 'subtitles' | 'descriptions'; srclang: string; label: string; default?: boolean }
```

## Behavior Specifications

### Rendering
- Wraps `<video>` inside `ResponsiveMedia` for aspect-ratio preservation
- Multiple `src` entries rendered as `<source>` elements within `<video>`
- `title` rendered as `aria-label` on the `<video>` element
- Caption tracks rendered as `<track>` elements
- If `caption` provided: wrapped in `<figure>` with `<figcaption>`
- `controls={true}` (default): native browser controls visible

### Inputs
- `autoPlay={true}` without `muted={true}`: forces `muted={true}` automatically and logs console.warn (browsers block unmuted autoplay)
- `tracks`: at most one `default={true}` track per `kind`

### Events
- Native `<video>` events (`onPlay`, `onPause`, `onEnded`, `onTimeUpdate`, etc.) passed through via rest props
- No custom events fired by this component

### Expected Reactions
- User clicks play: browser native play behavior
- User pauses: browser native pause
- End of video + `loop={true}`: video restarts automatically
- `autoPlay={true}`: video plays immediately on mount (muted)

### Validation
- `title` required — TypeScript enforces; component will not render without it
- `src` empty string: browser renders `<video>` without source; no crash but video unavailable
- Invalid track `srclang`: passed through to `<track>`; browser handles gracefully

### Accessibility
- `<video>` has `aria-label={title}` — the title is read by screen readers to describe what the video contains
- Caption tracks (kind="captions"): provide text alternatives for audio content (required for WCAG 1.2.2)
- Description tracks (kind="descriptions"): provide audio description for visual content
- `controls={true}` is mandatory for WCAG 2.1.1 (keyboard operable) — only set `controls={false}` if building custom controls
- `autoPlay` disabled by default: autoplay can cause issues for users with vestibular disorders and screen reader users
- WCAG 1.2.5: audio descriptions must be available for all prerecorded video with visual information

### USWDS Conventions
- Root figure/wrapper: `usa-video-embed`
- Video element: `usa-video-embed__video`
- Caption: `usa-figure__caption` (if used)

## Test Scenarios (Given/When/Then)

**Scenario: Basic render**
- Given: `src="/video.mp4"`, `title="City Council Meeting June 2025"`
- When: rendered
- Then: `<video>` with `aria-label="City Council Meeting June 2025"`; source element with correct src

**Scenario: Multiple sources**
- Given: `src={[{src:'/v.mp4',type:'video/mp4'},{src:'/v.webm',type:'video/webm'}]}`
- When: rendered
- Then: two `<source>` elements inside `<video>`

**Scenario: Caption track rendered**
- Given: `tracks={[{src:'/captions.vtt', kind:'captions', srclang:'en', label:'English', default:true}]}`
- When: rendered
- Then: `<track kind="captions" srclang="en" default>` inside `<video>`

**Scenario: Poster image shown**
- Given: `poster="/thumbnail.jpg"`
- When: rendered
- Then: `<video poster="/thumbnail.jpg">` attribute present

**Scenario: autoPlay without muted forces muted**
- Given: `autoPlay={true}`, `muted={false}`
- When: rendered
- Then: `<video autoplay muted>` — muted forced; console.warn fired

**Scenario: Wrapped in ResponsiveMedia**
- Given: any VideoEmbed
- When: rendered
- Then: `<video>` is inside a `ResponsiveMedia` wrapper with correct aspect-ratio

**Scenario: controls visible by default**
- Given: no `controls` prop
- When: rendered
- Then: `<video controls>` attribute present

**Scenario: caption below video**
- Given: `caption="Watch the full committee meeting"`
- When: rendered
- Then: `<figcaption>` text visible below video

**Scenario: title is required — enforced**
- Given: TypeScript compilation with no `title` prop
- When: type-checked
- Then: TypeScript error at compile time

## Edge Cases
- `src` as empty string: video element renders with no source; browser shows empty video; no crash
- `autoPlay` + reduced motion preference: override autoPlay to false when `prefers-reduced-motion: reduce` is set
- Caption track .vtt file 404: browser silently ignores missing tracks; no visual error
