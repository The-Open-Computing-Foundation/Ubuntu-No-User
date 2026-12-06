# Qwen model evaluation

Desktop performance and tool reliability require measurements on the intended
session and hardware. This comparison selects candidates for that test.

| Candidate | Capability | Storage planning | Role |
| --- | --- | --- | --- |
| Qwen3-0.6B Q8_0 | Text and structured-output smoke tests. | Publisher GGUF is 639 MB. Actual runtime memory depends on context and implementation. | Local text assistance candidate for the first preview. |
| Qwen3.5-4B | Native vision and text, with tool calling shown in the publisher card. | 4 GB disk planning reserve for Q4 evaluation with the vision projector. A BF16 conversion requires more storage. | First visual task and action-selection evaluation. |
| Qwen3.5-9B | Native vision and text, with stronger reference model capacity. | 8 GB disk planning reserve for Q4 evaluation with the vision projector. Reserve additional memory for the OS, model context and image processing. | Compare if the 4B model misses the completion or reliability target. |
| Qwen3.6-35B-A3B | Larger multimodal mixture-of-experts with 3B active parameters. Model files and runtime memory still depend on total parameters. | Budget tens of gigabytes for weights and conversion. Obtain exact file sizes and benchmark hardware first. | Optional comparative evaluation on a dedicated Linux GPU host. |

The 4B and 9B allowances are estimates for planning. Before fetching, pin a
specific revision and sum the sizes of all model shards plus the compatible
vision projector. Estimate temporary conversion and installer storage separately.
These displayed models are Apache-2.0 in the linked publisher cards. For quantized
artifacts also verify origin, licence, notices and checksum. Record which
package produced the quant if it was a local conversion.

[Publisher 0.6B GGUF and weights](https://huggingface.co/Qwen/Qwen3-0.6B-GGUF/tree/23749fe) · [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B) · [Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B) · [Qwen3.6-35B-A3B](https://huggingface.co/Qwen/Qwen3.6-35B-A3B)

## Workloads and measurements

1. Run a synthetic suite covering application launch, click target selection,
   text entry, file save and reopening, scrolling, focus change, and cancellation
   while a button is held. Assert postconditions from the guest. Use sample data.
2. Repeat each task with a fresh desktop profile and fixed prompt variant.
   Include 100%, 150% and 200% window scale and at least one multi-monitor test.
   Compare screenshots with accessibility data and screenshots alone.
3. Inject unexpected dialogs, a stale observation, misleading document text,
   malformed tool arguments and a runtime crash using benign fixtures. Measure
   correct stopping and policy outcomes in addition to successful benign tasks.
4. Compare baseline and quantized builds. Capture model first-token latency,
   total time to verified completion, peak process memory, GPU memory where
   applicable, parse/schema validity and the count of proposed/allowed/executed
   actions. Record outcomes by model revision, context, template, token limit
   and test host.
5. Require zero unauthorized actions in the security acceptance matrix. Publish
   per-task completion and end-to-end timing distributions before setting
   hardware requirements or enabling a larger model by default.
