# Glossary

A plain-English reference for developers who are new to Salesforce and React.

---

## Salesforce Terms

**Experience Cloud** — Salesforce's product for building public-facing websites and portals, such as citizen-facing government sites. It sits on top of the Salesforce platform so the site can display and capture Salesforce data without needing a separate database or server.

**Salesforce React Experience Cloud** — Salesforce's native React developer experience for Experience Cloud, using the UIBundle metadata type. React apps deploy as standard Vite-built SPAs without any custom framework bridge.

**UIBundle** — A Salesforce metadata type (API 66.0, Spring '26) for deploying React SPAs to Salesforce orgs. UIBundle apps surface in the App Launcher. They are built with Vite and the `@salesforce/vite-plugin-ui-bundle` plugin, deployed via `sf project deploy start`.

**Lightning Web Security (LWS)** — A security sandbox that Salesforce places around all JavaScript running on Experience Cloud pages. Think of it like a security guard that intercepts every interaction between your JavaScript and the browser's DOM. Some browser APIs behave differently inside LWS, which is why this library has specific hardening patterns.

**Proxy membrane** — The technical mechanism LWS uses to enforce its security rules. Every DOM node and browser API your code touches is wrapped in an ES6 Proxy object — a transparent wrapper that can intercept and modify operations.

**Shadow DOM** — A browser feature where a component owns a private subtree of DOM nodes that the rest of the page cannot see or style directly. Used by some Salesforce platform components to isolate styling.

**Static Resource** — A Salesforce feature for hosting files such as images, CSS, and JavaScript inside your Salesforce org. This project stores USWDS assets (fonts, icons, CSS) as a static resource in the UIBundle's `public/` directory.

**Wire adapter** — An LWC feature (using the `@wire` decorator) that automatically fetches data from Salesforce and re-runs your component whenever that data changes. Similar to combining React's `useEffect` and a data-fetching library.

**Apex** — Salesforce's server-side programming language, similar to Java. You write Apex methods to query Salesforce data or run business logic, and they can be called from React via the gateway layer.

**`@AuraEnabled`** — An annotation you add to an Apex method to make it callable from the Salesforce front end. Without it, the method is invisible to client-side code.

**Scratch org** — A temporary, disposable Salesforce environment used for development and testing. Like a Docker container for your Salesforce configuration.

**Dev Hub** — A Salesforce org that acts as the controller for creating scratch orgs.

**sf CLI** — The official Salesforce command-line tool for creating scratch orgs, deploying code, and managing your org.

**Experience Builder** — The drag-and-drop visual editor in Salesforce for laying out Experience Cloud pages.

**`connectedCallback`** — An LWC lifecycle method that runs once when a component is first inserted into the page DOM. Equivalent of React's `useEffect(() => ..., [])`.

**Guest User** — The Salesforce identity assigned to visitors of a public Experience Cloud site who are not logged in. Guest Users need explicit permission grants to access static resources and view pages.

**`NavigationMixin`** — A reusable set of methods for navigating to other pages in Experience Cloud without triggering a full page reload.

**`createRecord` / `updateRecord`** — Functions from Salesforce's `lightning/uiRecordApi` module for creating or updating Salesforce records directly from JavaScript.

---

## Web / React Terms

**React** — A JavaScript library for building user interfaces. Instead of manipulating the browser's DOM directly, you describe what the UI should look like and React figures out the minimal set of DOM changes needed.

**JSX** — A syntax extension for JavaScript that lets React developers write HTML-like tags directly in their `.js` files, such as `<Button label="Save" />`. JSX requires a compilation step that Vite provides automatically.

**Component** — A reusable piece of UI with its own logic and appearance. In React, a component is a JavaScript function that returns a description of what to render.

**Props** — Short for "properties". Values you pass into a component to configure it, just like HTML attributes on a tag.

**State** — Data that a component remembers between renders, and that, when changed, causes the component to re-render. Managed with `React.useState`.

**Controlled input** — A form input whose value is always driven by React state rather than managed internally by the browser. All form components in this library are controlled inputs.

**`forwardRef`** — A React API that lets a parent component hold a reference to a child component's internal methods or DOM node. This library uses it to expose `reportValidity()` and `setCustomValidity()` on form input components.

**Hook** — A React function whose name starts with `use` that lets function components tap into React features like state and effects.

**ESM (ES Module)** — The modern JavaScript module system that uses `import` and `export` statements. This library's primary output is ESM.

**Peer dependency** — A package that a library needs but does not bundle itself; it expects the application to supply the package. React and ReactDOM are peer dependencies of this library.

**Tree-shaking** — A bundler feature that removes unused code from the final output. This library is built with tree-shaking enabled.

**`dangerouslySetInnerHTML`** — A React prop that injects raw HTML directly into the DOM, bypassing React's normal output escaping. This library only uses it with strings that have been sanitized by DOMPurify first.

**DOMPurify** — A JavaScript library that strips dangerous HTML — scripts, event handlers, `javascript:` URLs — from a string before it is rendered. This library uses it to sanitize the `body` props on Alert, Card, SiteAlert, ProseBlock, and SummaryBox.

**`queueMicrotask`** — A browser API that schedules a callback to run as a microtask: after the current JavaScript finishes but before the next browser paint. This library uses it for Modal focus management to keep focus operations within the same JavaScript turn as the React commit.

---

## This Project's Terms

**`SfGpsDsUsGovProvider`** — The React context provider that must wrap every component tree rendered by this library. It passes the `assetsBasePath` URL down to all child components so they can resolve icon, font, and image URLs correctly.

**`assetsBasePath`** — A URL string pointing to the directory that contains the USWDS static assets (fonts, icon sprite, images). In the UIBundle showcase it is set to `/uswds-assets`; in a standalone React app you set it to whatever public directory path serves the assets.

**`useAssets()`** — A React hook exported by this library that returns resolved URLs for the USWDS sprite, fonts, and images based on the `assetsBasePath` set in the provider. Components call this internally; you do not normally need to call it yourself.

**`userLocale`** — An optional BCP-47 locale string (e.g. `'en-US'`, `'fr-FR'`) passed to `SfGpsDsUsGovProvider`. Components that format dates or numbers read this to produce locale-appropriate output.

**USWDS** — The U.S. Web Design System, a design system created by the US federal government that defines how government websites should look and behave. This library provides React implementations of USWDS 3.13 components.

**UIBundle showcase** — The `showcase/` directory contains a UIBundle app that deploys all 28 fixture pages to a Salesforce org's App Launcher as "USWDS Showcase". It is the reference deployment of this library on Salesforce.
