# Architecture decisions

## 001 · Ubuntu Desktop 26.04 LTS on AMD64

Use the latest confirmed 26.04 LTS desktop media as the base for the first release
line. The 26.04.1 point release provides the upstream GNOME 50 Wayland desktop with
a long support horizon. Ubuntu 24.04 LTS remains relevant for compatibility
comparison. Ubuntu 26.10's shorter maintenance window makes it a less suitable
default for a first distribution. Pin the exact tested upstream image digest in
the build record. Build host and guest target may differ.

[Ubuntu release table](https://wiki.ubuntu.com/Releases) · [26.04 LTS desktop changes](https://documentation.ubuntu.com/release-notes/26.04/summary-for-lts-users/)

## 002 · Preserve upstream Ubuntu boot and packages

Start with an ISO remaster and a minimal project overlay. Reuse the official live
boot configuration and base filesystem components. Keep the exact source digest,
tool versions, overlay revision, image configuration and generated boot reports.
Introduce signed project packages and a native AMD64 Linux build as the feature set
grows. Verify against the actual multi-layer Ubuntu live image and installer
before calling a remaster an installable release.

## 003 · Native Wayland observation and input

Use AT-SPI and portal primitives for the first operator implementation. Treat
device provenance and input restriction as compositor concerns with independent
recovery tests. This retains Ubuntu's supported desktop and avoids relying on
application windows or extensions to enforce OS-wide input policy.

## 004 · Local vision inference and typed actions

Evaluate a small Qwen vision model before choosing a system minimum. Give it an
explicit action schema and an observation snapshot. Keep authorization, action
execution, recovery and postcondition verification in separate trusted code.

## 005 · Separate development infrastructure

UNO coordinates repository work and retains development decisions. The installed
OS will contain the Qwen operating components and related session services. Shipped
OS packages must remain usable independently of the development coordinator.

## 006 · Name and licence review before redistribution

Ubuntu No User is the working project name. Canonical describes distinct terms
for personal/internal modification, redistribution and use of Ubuntu marks.
Keep this preview for local development while the release owner reviews the name,
modified-media artwork, Canonical approval requirements and licences of included
components. Consider Apache-2.0 for original userland code and preserving
upstream licence terms for modifications, subject to owner approval and
compatibility for each component. Record the final decision with the package
inventory and source-offer requirements before release.

[Canonical's intellectual property policy](https://canonical.com/legal/intellectual-property-policy)
