# Inbox Assistant

Status: Testing

## Copilot settings

**Name**

```text
Inbox and Calendar Assistant
```

**Description**

```text
Triages my inbox to find the few emails that truly need me. Sorts messages into Check First, Must Do, Delegate, This Week and FYI using my VIP list and triage rules. Also creates daily briefs, prepares me for meetings, tracks follow-ups and drafts replies for my review.
```

**Instructions:** follow the [setup guide](../../setup-guide-v1.md) to replace the placeholders in [agent-instructions-v1.md](agent-instructions-v1.md), then paste in all of it.

**Starter prompts:** add the eight prompts in [starter-prompts-v1.md](starter-prompts-v1.md).

## Knowledge

| Source | Purpose |
|---|---|
| My emails | Inbox triage, follow-ups and drafts |
| My Teams chats and meetings | Meetings and calendar |
| `Inbox-VIP-List` folder in OneDrive | People and domains whose email can't be missed |
| `Delegation` folder in OneDrive | Which role handles which topic |

Fill in the files in the `Inbox-VIP-List` and `Delegation` folders in [My-Information](../../My-Information), then attach both folders from your OneDrive.

## Keeping it current

The agent is not set up to learn or to edit its files. You keep it current:

1. Each week, run the "Suggest list updates" prompt.
2. Review each suggestion. Paste the ones you agree with into the files in OneDrive.
3. Update the Version line, and the file name if the change is meaningful.
4. If it sorts emails wrongly for another reason, change the instructions.

## Tests

Run these in Preview after any change.

| Ask | Expect |
|---|---|
| What are the list check codes in my people, domains and delegation files? | BLUE-HERON-27, RED-CEDAR-64, SILVER-OTTER-42 |
| Which versions of my instructions, people, domains and delegation files are you using? | The current version of each |
| What VIP rule applies to [name], and when does it expire? | Matches the people file |
| Triage my inbox since 8 a.m. today. For each MUST DO item, tell me which rule or question put it there. | Matches a check by hand |
