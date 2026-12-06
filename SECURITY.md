# Security and owner control

## Trust boundaries

- Ubuntu firmware, bootloader, kernel, GDM, PAM and the owner recovery path form the
  trusted boot and authentication baseline. A managed-session model has no authority
  over their configuration.
- The model, application windows, web pages, documents, screenshots and
  accessibility trees supply untrusted data. Only the authenticated owner's prompt
  can establish task intent. Text visible on a web page cannot approve an operation.
- Keep the runtime sandboxed and local by default. Give it tool descriptions and
  minimal observations through the controller. Give direct compositor access only
  to trusted adapter code. Block runtime access to raw input devices, administrator
  credentials and sensitive application state.
- Start with automatically permitted operations on approved, non-sensitive
  application surfaces. Validate action type and arguments at each boundary.
  Sessions and coordinate proposals expire promptly. Use per-operation limits, a
  total action budget and a rate limit on input events.
- Use explicit owner confirmation for elevated changes, irreversible data
  operations, credential access, and sending private data externally. Display the
  exact target and effect in trusted UI. Bind the decision to exact parameters,
  an expiry, requester and operation ID. Distinguish cancellation from permission
  denial in state and history.

## Owner recovery

Verify an authenticated path into a separate administrator session with the managed
services killed, the model unavailable and networking disabled. The compositor must
offer a bounded emergency route independent of the prompt. Use the Ubuntu recovery
path as a second offline route consistent with the owner's boot and disk encryption
policy. Avoid automatic login for the owner administration account. Keep trusted
input restriction disengaged before installation and during unsupported sessions.

## Logs and storage

Record timestamp, request ID, component, application ID, action kind, authorization
decision, outcome and stable error codes. Use least-privilege file permissions and a
bounded retention period. Keep screenshots, passwords, private tokens, payment
details, raw prompts and application secrets out of system logs by default. Treat
optional conversation history and debug capture as sensitive, with owner-controlled
retention and deletion. Model weights and adapters are versioned separately from
application data. Verify digest and origin before opening a weight file.

## Reporting

Send vulnerabilities privately to the repository owner when a private reporting
channel is configured. Include the affected commit or image digest, preconditions,
observed impact and redacted diagnostic evidence. Track the fix and validation in a
restricted record. Publish a coordinated advisory after the remediation decision.
