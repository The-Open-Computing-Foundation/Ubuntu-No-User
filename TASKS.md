# Engineering backlog

| ID | Priority | Depends on | Assignment | Finish condition |
| --- | --- | --- | --- | --- |
| IMG-01 | P0 | | Codex | Build the initial AMD64 live ISO and record the input and output digests, boot metadata and availability of a live graphical session. |
| IMG-02 | P0 | IMG-01 | Gemini CLI | Verify the separate UEFI boot and desktop test, record the firmware and image digest, and identify any installer regression. |
| UX-01 | P0 | IMG-01 | Codex | Implement the integrated prompt with keyboard submission, operation status, history and an independent Cancel action. |
| CTL-01 | P0 | | Codex | Implement the request-state machine and fake adapters. Exercise timeout, stale target, retry, cancellation and failure reporting. |
| CTRL-02 | P0 | CTL-01 | Claude Code | Define the compositor and controller boundaries and review access to secrets, policy errors and authorization state. |
| AI-01 | P1 | CTL-01 | Gemini CLI | Pin a small vision model and local runtime, run the evaluation matrix, and record accepted capabilities and resource use. |
| CTRL-03 | P1 | CTRL-02, AI-01 | Codex | Demonstrate visible, bounded input with stable observation IDs and target verification in a normal Wayland session. |
| SEC-01 | P0 | CTRL-02 | Claude Code | Validate owner recovery when the managed services, desktop or network are unavailable. |
| INPUT-01 | P0 | CTRL-03, SEC-01 | Codex | Apply the physical input policy at the compositor, then verify the device, focus and identity matrix. |
| DIST-01 | P1 | IMG-02, INPUT-01 | Shared | Validate disk installation and updates, review distribution terms, and record image provenance and a release-readiness decision. |

Assignments are roles for planned work. Record actual provider availability and
task ownership in UNO once each provider session is verified. Record completed
evidence in the pull request and link it here or from the UNO task.
