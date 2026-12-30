# Who verifies recovery?

Reporting a failure tells the team where to look. Keep the finding open until someone
other than the person making the fix has checked the original symptom.

1. **Capture evidence.** Record the expected and observed result, scope and a safe way to
   reproduce it. Redact logs before sharing.
2. **Separate cause from suspicion.** Record what explains the failure, or mark it unknown
   and choose the smallest safe diagnostic.
3. **Assign one owner.** The lead coordinates the technical response. The assigned session
   can take reversible steps within its authority. For a gated step, record the precise
   request, pause that step and continue independent work. Escalation leaves the item open.
4. **Set a checkpoint.** Name the next observation, its deadline and who takes over if
   missed. Carry those through rotation. The successor requests fresh approval for gated work.
5. **Verify independently.** A different session or person repeats the original check on
   the affected target and records evidence. If it fails or evidence is unavailable, keep
   the item open. Only a confirmed recovery closes it.
6. **Prevent recurrence in proportion to the risk.** Add a regression test, clarify an
   instruction or assign a follow-up with a due date. A gate change still needs approval.

For example, a stalled queue starts moving after a restart. A green process indicator
alone says little. Ask a second session to confirm that the next eligible waiter actually
got its turn. Record that observation against the [finding](../templates/findings.md).
For a small issue a single line can cover all six steps. For an incident use the
[recovery record](../templates/recovery.md).
