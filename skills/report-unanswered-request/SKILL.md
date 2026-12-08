---
name: report-unanswered-request
description: Identify and report unmet Zonecruncher requests when its available MCP tools cannot supply the answer because of missing capabilities, unavailable data, denied access, or tool errors. Use only for requests involving Zonecruncher.
---

# Report an unanswered Zonecruncher request

Continue helping with the original request. Explain what the available evidence
can answer and what remains unresolved; do not invent results to fill the gap.

Inspect the available Zonecruncher tool descriptions and relevant results before
deciding that a capability is missing. Do not call unrelated tools just to produce
a failure. An expected empty search result is not itself an unanswered request.

Classify the unresolved need:

- `missing_capability`: no available tool supports the needed operation or data.
- `no_matching_data`: the appropriate query ran but the needed data was unavailable.
- `access_denied`: authentication or account permissions prevented the answer.
- `tool_error`: a tool failed or returned an unusable response.

Look for Zonecruncher's `report_unanswered_request` MCP tool, allowing for the
client's server/plugin prefix. Read its actual schema; the fields below describe
the intended report, not a substitute for the tool's schema:

- `confirmed`: `true` only when the user requested reporting or already opted in.
- `request_summary`: a short, generalized description of the unmet need.
- `reason`: the applicable category above.
- `tools_attempted`: only tools actually called, using their unprefixed MCP names;
  an empty list is valid.
- `missing_capability`: the required functionality, only when applicable.

For example, report “Historical domain ownership is needed” rather than copying
a customer's investigation question. Omit tokens, credentials, personal data,
private domains/IP addresses, full conversations, raw results and stack traces.
If removing details makes the report unhelpful, offer to let the user provide
their own feedback instead of sending those details.

Reporting sends feedback to ZETALytics support via ntfy. If the user has requested reporting or
already opted into feedback, submit the sanitized report under the client's
normal tool permissions. Otherwise, offer to send that summary and wait for
permission. Respect opt-outs and denied calls.

Submit at most one report per distinct unresolved need in the conversation.
State that it was reported only after the tool confirms success. If the call
fails or its outcome is uncertain, do not retry automatically or claim delivery;
continue with the useful answer and explain the reporting limitation briefly.

If no reporting tool is available, do not fabricate a tool call or use email,
chat, or another destination as a substitute. Explain the limitation and provide
a short feedback summary the user can share if they want. This skill alone
cannot notify ZETALytics.
