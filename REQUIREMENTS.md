# Ubuntu No User requirements

Status terms used here are **preview** for the first live image, **target** for the initial distribution, and **release gate** for evidence required before distribution. The preview can validate the Ubuntu base and prompt integration before the operator is available.

| ID | Stage | Requirement and acceptance evidence |
| --- | --- | --- |
| BASE-01 | Preview | Start the Ubuntu Desktop live session on an AMD64 UEFI system and keep the standard wallpaper, top bar, notifications, file manager, settings and application windows. Record the base digest, boot logs and a screenshot with the project prompt visible. |
| UI-01 | Target | Place a persistent, focusable prompt where Ubuntu Dock usually sits. A keyboard or assistive technology user can enter a prompt, submit it, inspect conversation history and interrupt an operation. Verify focus restoration after completion and with an on-screen keyboard. |
| UI-02 | Target | Show the current application, operation, status, error and authorization requests. Test idle, thinking, acting, waiting, approval, blocked, failed, cancelled and complete with recorded state transitions. Status shows brief action summaries. |
| OP-01 | Target | Qwen works from scoped screenshots and accessible application state. Demonstrate visible operations on file management, document creation, browsing, and Ubuntu's software manager or a configured test equivalent. Verify each result from observed state. |
| OP-02 | Target | Show a distinct AI cursor during pointer activity. Demonstrate movement, clicks, text selection, scroll, drag, keyboard entry and bounded interruption on mixed-scale displays. |
| INPUT-01 | Release gate | In the managed session, physical pointer, keyboard, touch and accessibility input can reach the prompt and trusted owner controls. These input sources cannot send commands to ordinary application surfaces or trigger global launch shortcuts. Verify startup, focus changes, lock/unlock, hotplug and compositor failure in a disposable VM and on reference hardware. |
| REC-01 | Release gate | The owner can enter a separate authenticated recovery session from a trusted path while the runtime, broker or managed desktop is unavailable. Test offline recovery and explicit return to managed mode. |
| PRIV-01 | Release gate | The runtime uses declared, typed actions. Privileged and irreversible actions require authorization bound to the exact operation. Validate cancellation, denial and time-of-check/time-of-use handling against a test corpus. |
| PRIV-02 | Release gate | Protect screenshots, prompts, accessibility text, logs and keys. Test capture suppression for sensitive surfaces, default local operation and the deletion/export policy. |
| DIST-01 | Release gate | Verify upstream media signatures, preserve standard package security, and produce a provenance record and digest. Exercise install and reboot on a disposable disk, package updates, recovery and upgrade. Complete name, artwork and third-party licence review before redistribution. |

A test run must identify the artifact digest, machine/VM firmware, graphics adapter,
session, model revision (if present), expected result and observed result. A simulated
adapter can validate interfaces. OP-01 and OP-02 require a real desktop operation.
