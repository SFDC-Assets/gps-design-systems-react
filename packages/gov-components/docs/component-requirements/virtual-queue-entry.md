# VirtualQueueEntry

## Overview
A widget that allows citizens to join a virtual wait queue for in-person services, with real-time availability status and channel-routing fallback when the queue is unavailable. Sources: CA DMV "Get in Line Now" feature (powered by Qmatic). Applicable to any gov IDO site that also supports walk-in services with wait times (e.g. Service Provider Portal, Justice Portal check-in).

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `status` | `'available' \| 'unavailable' \| 'loading'` | Yes | — | Current queue availability |
| `onJoinQueue` | `() => void` | Yes | — | Called when user clicks "Get in line" |
| `queueUrl` | `string` | No | — | External queue system URL (opens in new tab if provided) |
| `estimatedWait` | `string` | No | — | Wait time string (e.g. "About 20 minutes") |
| `unavailableMessage` | `string` | No | `'Virtual queue is currently unavailable.'` | Shown when status="unavailable" |
| `unavailableHours` | `string` | No | — | When queue is available (e.g. "Mon–Fri, 8am–5pm") |
| `fallbackChannels` | `Array<{label: string, href: string}>` | No | — | Alternative options shown when unavailable |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- **available**: "Get in line" button + optional estimated wait time + optional queue position display
- **unavailable**: unavailability message + optional hours + fallback channel links
- **loading**: skeleton/spinner while fetching queue status

### Inputs
- `status`: drives entire display; consumer polls queue API and updates
- `queueUrl`: if provided, "Get in line" opens external queue system in new tab; `onJoinQueue` still fires first

### Events
- **`onJoinQueue`** `() => void`: fires when user clicks "Get in line" button (even if queueUrl provided)

### Expected Reactions
- Click "Get in line": `onJoinQueue()` called; if `queueUrl`, opens in new tab
- `status` changes from loading → available: skeleton replaced by button
- `status` changes to unavailable: button hidden; fallback channels shown

### Validation
- `status="available"` without `onJoinQueue`: TypeScript enforces required; component cannot work without it
- `estimatedWait` with `status="unavailable"`: wait time not shown (only shown when available)

### Accessibility
- "Get in line" button: `<button type="button">` with clear descriptive label (not just "Join")
- Status change announced: `<div aria-live="polite">` wrapping status message — screen readers hear when availability changes
- Loading state: `aria-busy="true"` on button; button disabled
- Unavailable: fallback links in standard `<ul>` list
- `estimatedWait`: linked to button via `aria-describedby`

### USWDS Conventions
- Root: `usa-virtual-queue`
- Available state: `usa-virtual-queue--available`
- Unavailable: `usa-virtual-queue--unavailable`
- Join button: `usa-button`
- Wait time: `usa-virtual-queue__wait`
- Fallback links: `usa-list`

## Test Scenarios (Given/When/Then)

**Scenario: Available state shows button**
- Given: `status="available"`
- When: rendered
- Then: "Get in line" button visible; unavailable message not shown

**Scenario: Unavailable hides button**
- Given: `status="unavailable"`
- When: rendered
- Then: "Get in line" button not rendered; unavailability message shown

**Scenario: onJoinQueue fires on button click**
- Given: `status="available"`; `onJoinQueue` spy
- When: user clicks button
- Then: `onJoinQueue()` called once

**Scenario: queueUrl opens new tab**
- Given: `queueUrl="https://queue.dmv.gov"`; user clicks button
- When: click
- Then: `onJoinQueue` called AND new tab opens to queue URL

**Scenario: Estimated wait shown when available**
- Given: `status="available"`, `estimatedWait="About 15 minutes"`
- When: rendered
- Then: "About 15 minutes" visible near button

**Scenario: Loading state shows spinner**
- Given: `status="loading"`
- When: rendered
- Then: spinner/skeleton shown; no button

**Scenario: Fallback channels shown when unavailable**
- Given: `status="unavailable"`, `fallbackChannels={[{label:'Call us', href:'tel:800-555-1234'}]}`
- When: rendered
- Then: "Call us" link visible

**Scenario: Status change announced**
- Given: `aria-live` region; `status` changes from loading to available
- When: DOM updates
- Then: polite announcement of availability

## Edge Cases
- Queue system down (status="unavailable" with no fallbackChannels): renders unavailable message alone; still usable
- `estimatedWait` updated frequently: re-renders with new estimate; no flash (CSS transition on text)
