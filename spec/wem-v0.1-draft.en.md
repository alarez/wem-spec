# Web Eco‑Mode (WEM) — Minimal Interoperability Spec v0.1 (Draft)

## Scope
Defines minimal discovery + activation API to enable a reduced‑impact mode.

## Discovery (MUST)
A supporting site MUST signal support via meta or JS flag.

## Activation (MUST)
A supporting site MUST expose `window.enableWebEcoMode()`.

## Non‑normative impacts (MAY)
Reduce motion, degrade assets, pause media, stop polling, defer non‑critical logic.

## Constraints (MUST)
Must not remove essential content; must preserve WCAG 2.1 AA; user must be able to revert.

## Status
Draft for review and prototyping — non‑normative.
