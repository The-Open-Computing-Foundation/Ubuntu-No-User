# Roadmap

| Milestone | Work | Evidence |
| --- | --- | --- |
| 0. Live preview | Verify and remaster the chosen AMD64 Ubuntu Desktop image. Launch the prompt UI and retain the normal Ubuntu desktop. | Build log, artifact digest, boot evidence and desktop screenshot. |
| 1. Session controller | Add request state, structured action schema, cancellation, local history and a deterministic test adapter. | State-transition and interrupted-action tests. |
| 2. Native visual operator | Attach Qwen inference, GNOME session observations and visible input. Exercise safe file, browser and document workflows. | Recorded operation traces, model evaluation and repeated completion rates. |
| 3. Managed session | Add trusted authorization and recovery. Implement physical-event isolation and a protected operator input channel. | Recovery drill and positive/negative input matrix on native and emulated AMD64. |
| 4. Install and maintain | Install to disposable storage, exercise boot and recovery, test apt updates and project rollback, review names and third-party notices. | Release test report, package and licence inventories, and signed provenance. |

An ARM64 image follows the AMD64 release tests and architecture coverage. A
shorter or longer schedule for any milestone depends on the evidence required in
[REQUIREMENTS.md](REQUIREMENTS.md).
