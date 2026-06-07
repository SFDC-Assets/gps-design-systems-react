# Download

## Overview
A standardized file download link displaying the filename, file type badge (PDF, DOCX, CSV, etc.), file size, and optional description. Government sites routinely offer downloadable forms, reports, and policy documents; this component ensures consistent presentation and accessibility. Sources: France DSFR `Download` component. Applicable across all 11 gov IDO sites for forms, reports, and policy documents.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `href` | `string` | Yes | — | File URL |
| `filename` | `string` | Yes | — | Display filename (e.g. "Application Form 2025") |
| `fileType` | `string` | No | — | File type label (e.g. 'PDF', 'DOCX', 'XLSX'); auto-detected from `href` extension if omitted |
| `fileSize` | `string` | No | — | Human-readable size (e.g. '2.3 MB', '450 KB') |
| `description` | `string` | No | — | Brief description of the document |
| `lang` | `string` | No | — | Language of the document if different from page language (e.g. 'es') |
| `download` | `boolean \| string` | No | `true` | HTML `download` attribute; string = suggested filename |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Document icon (generic file or type-specific) on the left
- Filename as the link text (clickable)
- File type badge inline after filename (e.g. "[PDF]" or a styled tag)
- Optional file size in muted text
- Optional description below filename in smaller text
- Clicking the link triggers file download (not tab navigation)

### Interactions
- Click: initiates download via `download` attribute behavior
- Not a navigation link — file download

### States
- **Default**: icon + filename + type badge + optional size + optional description
- **No type badge**: when `fileType` cannot be determined from `href` and not provided; renders without badge

### Accessibility
- `<a href>` with `download` attribute
- Accessible name: "[filename] [fileType] [fileSize]" — all metadata announced together so screen reader user knows what they'll get before clicking
- Constructed accessible name: `aria-label="{filename}, {fileType} file, {fileSize}"` or via `aria-describedby` pointing to type+size span
- `lang` attribute on the `<a>` element if document is in a different language
- File type badge: `aria-hidden="true"` if type is already in `aria-label`; otherwise included
- WCAG 2.4.4: link purpose clear from filename + type alone

### USWDS Conventions
- Root: `usa-download`
- Link: `usa-download__link`
- Icon: `usa-download__icon usa-icon` (`aria-hidden="true"`)
- Filename: `usa-download__filename`
- Type badge: `usa-tag usa-download__type`
- Size: `usa-download__size`
- Description: `usa-download__description`

## Test Scenarios (Given/When/Then)

**Scenario: Default render**
- Given: `href="/form.pdf"`, `filename="Application Form 2025"`, `fileType="PDF"`, `fileSize="1.2 MB"`
- When: rendered
- Then: "Application Form 2025" as link text; "PDF" badge visible; "1.2 MB" muted text

**Scenario: Auto-detect file type from extension**
- Given: `href="/report.docx"`, `fileType` not provided
- When: rendered
- Then: "DOCX" file type badge visible (auto-detected from .docx extension)

**Scenario: Link triggers download**
- Given: any Download component
- When: DOM inspected
- Then: `<a>` has `download` attribute

**Scenario: Accessible name includes metadata**
- Given: `filename="Annual Report"`, `fileType="PDF"`, `fileSize="3.4 MB"`
- When: accessibility tree read
- Then: link announced as "Annual Report, PDF file, 3.4 MB" or equivalent

**Scenario: Description shown below filename**
- Given: `description="This form is required for all new applicants."`
- When: rendered
- Then: description text visible below filename

**Scenario: lang attribute on foreign-language document**
- Given: `lang="es"` for a Spanish document
- When: accessibility tree inspected
- Then: `<a>` element has `lang="es"` attribute

**Scenario: No fileSize — size text omitted**
- Given: `fileSize` not provided
- When: rendered
- Then: no size text in DOM; accessible name does not include size

**Scenario: No description — description omitted**
- Given: `description` not provided
- When: rendered
- Then: no description element in DOM

**Scenario: Custom suggested filename**
- Given: `download="grant-application-2025.pdf"` (string value)
- When: rendered
- Then: `<a download="grant-application-2025.pdf">` attribute present

## Edge Cases
- `href` with no file extension: no auto-detected type; renders without type badge unless `fileType` provided
- `href` to a dynamic URL (e.g. `/api/documents/123`): `fileType` must be provided manually
- Very long `filename`: wraps within component; does not overflow container
- `download={false}`: link opens file in browser instead of downloading; remove download attribute
