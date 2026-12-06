# Qwen integration

The preview can use Qwen3-0.6B for local text assistance. It has a text-only
interface. Keep application launching in a fixed, separately validated list
of built-in actions. The visual operator will require a Qwen vision model
and the observation and action adapters in [the architecture](../ARCHITECTURE.md).

## Inference process

Use a pinned `llama.cpp` runtime as the cross-platform baseline. On macOS,
test native Apple Silicon with Metal. On Ubuntu AMD64, begin with a CPU
build with an explicit instruction-set baseline. Enable an optional GPU backend
only on supported test hardware and pass through the same acceptance tests.
A server process should bind to local loopback or a Unix socket, operate on a
read-only model directory and use a limited process environment. A child process
can be used for the preview when it supports bounded input, output and cancellation.
Record server version, chat template behavior and response format as part of the
contract. Consider MLX for Apple development experiments and vLLM for a larger
GPU-backed experiment. Keep these alternate backends optional.

[llama.cpp](https://github.com/ggml-org/llama.cpp) · [llama.cpp server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) · [MLX](https://github.com/ml-explore/mlx) · [vLLM setup](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/)

## Version 1 operator contract

Provide user intent and a bounded snapshot containing a request ID, session ID,
capture/observation ID, active application ID, state, accessibility data, and
an optional short-lived image. Give the model the currently permitted action
types as JSON schemas. Allow one proposed action per turn with a short
owner-facing status message.

| Field | Validation |
| --- | --- |
| `schema_version` | Exact adapter major version. |
| `request_id`, `observation_id` | Exact live IDs from the current instruction and capture. |
| `action` | One supported type, such as `focus_app`, `click`, `scroll`, `type_text`, `wait` or `finish`. |
| `target` | Declared application and accessibility node or in-bounds point for the current monitor and capture. |
| `arguments` | Closed, action-specific schema with length and range constraints. |
| `status` | Brief owner-facing explanation, stripped of raw reasoning and sensitive values. |

Reject malformed or ambiguous output before any side effect. A tool call
describes a proposal. Authorization belongs to the controller and broker.
The broker sends back an outcome code and verified state, such as application
focus or document existence. Check the same snapshot at execution time when
possible. After completing a call, refresh observations before a second action.
Keep the configured context modest for the first evaluation, then adjust with
measured performance. Terminate or suspend the active request on a stale target,
cancel, expired authorization or model failure.

## Artifacts and offline behavior

Record the native runtime commit/checksum, pinned upstream revision, source URL,
SHA-256, quantization, projector hash if required, licence and download size under
the external model/artifact workspace. Prefer the publisher's weights or a
controlled conversion from a pinned publisher revision. Keep binary weights out
of Git. Use a trusted installer or package source for runtime executables. Cache
models outside of the live build staging directory. Offline tests should disable
networking, verify no external lookup and verify request cancellation. If a
model is unavailable or invalid, report its status in the prompt while keeping
the owner recovery path active.
