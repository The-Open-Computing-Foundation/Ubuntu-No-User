# System architecture

Ubuntu No User is an AI-operated graphical session on Ubuntu. The owner gives
instructions to Qwen and watches Qwen interact with applications. The prompt,
authorization UI and recovery entry remain direct owner controls. In the first
live preview, the input and installer stay conventional while the project’s
GNOME Shell prompt and bounded application launch get tested.

## Operating system

| Layer | Initial design |
| --- | --- |
| CPU and firmware | AMD64 is the first deliverable. Use UEFI as the primary verification path, with firmware and Secure Boot status recorded per image. Keep the upstream boot layout when remastering. ARM64 is a later release target. |
| Boot and kernel | Keep Ubuntu's installer/live boot, signed kernel and modules, initramfs, drivers and systemd. Stock boot support must be verified for the modified image on a changed-input test matrix. |
| Login and session | GDM and PAM own local authentication. Provide a GNOME Shell Wayland managed session for daily use and a separately authenticated Ubuntu administration session for recovery. Keep managed-session and owner-administration identities distinct. |
| Desktop | Preserve Ubuntu's Shell, Yaru styling, wallpaper, top bar, applications, notifications and window behavior. Disable the interactive dock only after the replacement prompt reliably starts in the managed session. |
| Storage | Use standard Linux filesystem layout and installer options. Managed state belongs under XDG directories. Model artifacts can use a separate read-only directory. Settings, state and models must have independent version and backup policies. |
| Services | systemd user services supervise the controller and local inference, with readiness and bounded restart. The session UI has a recovery link and can report broker/runtime failure independently. Privileged resource management stays in ordinary system services. |
| Apps and network | Favor normal visible desktop interactions. Use fixed App IDs for launch routing, declared operations for privileged package/network changes, and Ubuntu system services such as NetworkManager and apt for backend state. The inference runtime can run offline. |
| Updates and recovery | Preserve signed upstream apt repositories. Release project packages through a separate signed channel when implemented. Record compatible versions and retain a tested rollback path for project packages and managed-session settings. |

[Ubuntu LTS release notes](https://documentation.ubuntu.com/release-notes/26.04/) · [Ubuntu package archive](https://ubuntu.com/project/docs/how-ubuntu-is-made/concepts/package-archive/)

## Session packages and boundaries

| Component | Contract |
| --- | --- |
| Prompt surface | Ubuntu-styled Shell integration or a session-owned native window for the preview. Publishes a request ID for each submission. Presents live status and a trusted Cancel action. Owns focus while composing. |
| Controller | Holds session state, cancellation and action deadlines. Assembles a scoped observation and forwards it to inference. Validates the proposal against a versioned schema and policy before routing. Provides brief actor/status text and verified results to the prompt. |
| Observation adapter | Combines active application identity with AT-SPI roles, labels and bounds. Adds a bounded PipeWire screenshot only when needed. Protect desktop prompts, password surfaces and other sensitive windows from capture. |
| Action adapter | Maps approved application activation and input events to a live session. Can move a visible cursor along a line with deterministic easing, indicate input briefly and publish active application status. Verifies the active target and coordinates against the same observation. |
| System operations | Small authenticated and policy-checked interface to privileged operations, with fixed argument types. Owns validation, any owner approval, stable operation IDs, and postcondition metadata. |
| Qwen adapter | Local model uses the inference contract in [QWEN.md](docs/QWEN.md). Returns text and candidate actions. Transport has explicit queue, timeout, cancellation and output bounds. |

A request uses the transitions `queued → observing → planning → verifying policy →
acting → verifying result`. Approval pauses execution and binds the eventual action to
the application, operation parameters, session, expiry and nonce. A failed
verification refreshes observations or stops with an explanation. The controller does
not report success until it checks the postcondition. Cancel drops queued events,
releases held keys or buttons and verifies the adapter has stopped. If input transport
can no longer be trusted, close it and enter the error state.

## Wayland implementation and evidence

Use an unmodified Ubuntu session first to test the visual operator with explicit
owner consent. Use the ScreenCast and RemoteDesktop portals with PipeWire and
libei/EIS. Screen-to-input transforms must use stream IDs, logical dimensions,
rotation and scale for the current topology. AT-SPI is a preferred source of
semantic state, including bounds. For ordinary visual operations, move the cursor
to the identified control and act through the supported input adapter so the owner
can follow the action. Capture, focus and coordinate testing should cover native
Wayland applications and XWayland clients separately.

The restricted session requires a compositor-enforced policy. Prototype where
Mutter can reliably distinguish trusted physical input from the managed EIS sender.
Physical input should be routed only to the project prompt, the trusted approval
surface, accessibility input pathways and the recovery shortcut. Match allowlists
by trusted surface identity and active session. Untrusted global shortcuts,
OSKs, device hotplug and focus transitions must obey the same policy. Authenticate
and bind the compositor channel to the active controller. A Shell extension can
build the prompt and indicate AI activity. Treat the compositor enforcement and
recovery guarantees as separate acceptance work. Portal InputCapture provides activation semantics for capture sessions.
Test input origin and recovery independently.
If the stock compositor cannot express the policy, use a small auditable
Mutter patch and test each upstream update against the input matrix. Keep the
managed restriction disabled until recovery works with the controller stopped.

[XDG RemoteDesktop portal](https://flatpak.github.io/xdg-desktop-portal/docs/doc-org.freedesktop.portal.RemoteDesktop.html) · [XDG InputCapture portal](https://flatpak.github.io/xdg-desktop-portal/docs/doc-org.freedesktop.portal.InputCapture.html) · [AT-SPI documentation](https://docs.gtk.org/atspi2/)

## Implementation order

Prove that the prompt starts and recovers on an upstream live image. Implement
schema validation, fake desktop integration and request-state tests before
connecting input. Run the visual operator with normal session input and no
privileged actions. Build recovery and run the physical-input boundary matrix
before enabling managed mode on any installed system.
