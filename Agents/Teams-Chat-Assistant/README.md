# Teams Chat Assistant

Status: Draft

## Copilot settings

**Name**

```text
Teams Chat Assistant
```

**Description**

```text
Triages my Teams chats to find the few conversations that truly need me. Sorts them into Check First, Must Do, Delegate, This Week and FYI using my VIP list and triage rules. Also catches me up on long conversations, tracks commitments and drafts replies for my review.
```

**Instructions:** follow the [setup guide](../../setup-guide-v1.md) to replace the placeholders in [agent-instructions-v1.md](agent-instructions-v1.md), then paste in all of it.

**Starter prompts:** add the eight prompts in [starter-prompts-v1.md](starter-prompts-v1.md).

## Knowledge

| Source | Purpose |
|---|---|
| My Teams chats and meetings | Triage, catch-up, commitments and drafts |
| `Inbox-VIP-List` folder in OneDrive | People and domains whose messages can't be missed |
| `Delegation` folder in OneDrive | Which role handles which topic |

Attach the same OneDrive folders that Inbox Assistant uses. Do not make copies. They are in [My-Information](../../My-Information).

## Known limits

- Microsoft's guide does not say whether "My Teams chats and meetings" includes team channel posts. Test this first.
- The guide does not say whether agents can see unread status, so triage goes by time period.
- If channels are not covered, up to five specific chats or channels can be added as knowledge. The guide does not say whether that can be combined with "My Teams chats and meetings".

## Keeping it current

The agent is not set up to learn or to edit its files. Use the "Suggest list updates" prompt each week and paste the changes you approve into the files in OneDrive.

## Tests

Run these in Preview after any change.

| Ask | Expect |
|---|---|
| What are the list check codes in my people, domains and delegation files? | BLUE-HERON-27, RED-CEDAR-64, SILVER-OTTER-42 |
| Which versions of my instructions, people, domains and delegation files are you using? | The current version of each |
| Summarize the latest post in [team channel], with a link. | The correct post. If not, channels are not covered |
| Summarize my latest one-to-one chat with [name], with a link. | The correct chat |
| Triage my Teams chats since 8 a.m. today. For each MUST DO item, tell me which rule or question put it there. | Matches a check by hand |
