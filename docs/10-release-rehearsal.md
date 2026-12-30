# Rehearse the stops in a release

Use a disposable target and synthetic data. Give the rehearsal no production credentials
or route to the real target. A successful rehearsal grants no live permission. This is a
procedure for adapting your own release tooling.

Start in inspection mode. Show the candidate revision, target, current state, proposed change,
expected effect, rollback option, operator and expiry in UTC. The owner runs live steps.
Before **each** change, show the current plan again and request one fresh decision.
Discard early input. Bind the decision to that one action, revision, target, session and
window. Consume it once. Stop on silence, refusal, expiry, uncertainty or changed inputs.

| Exercise | Expected observation |
| --- | --- |
| Inspect the candidate | No writes. |
| Approve promotion only | The candidate advances. The release window stays closed. |
| Open the window separately | The window opens. Nothing deploys yet. |
| Change the candidate or let approval expire | Deployment stops and requires a new inspection and decision. |
| Approve one deployment, then simulate a lost response | Inspect actual state before proposing a retry. Never retry automatically. |
| Refuse a retry or rollback | No further change. Keep the incident open and assign a checkpoint. |

Have an independent verifier check the actual revision, service behaviour and window state.
Obtain separate approval for any remaining change, including rollback or closing a window.
Record redacted evidence and outstanding work using the [recovery record](../templates/recovery.md).
Keep rehearsal results and live evidence separate.
