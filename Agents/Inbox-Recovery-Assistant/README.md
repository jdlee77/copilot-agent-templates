# Inbox Recovery Assistant

Status: Draft

For someone who has been away from email, or is buried in it. It finds the emails that may still matter, then helps clear the rest in small, checked batches. Use it until the backlog is gone, then use only [Inbox Assistant](../Inbox-Assistant/README.md).

**To work through a backlog, follow the [recovery guide](../../inbox-recovery-guide-v1.md).** This page covers setting up the agent.

## Copilot settings

**Name**

```text
Inbox Recovery Assistant
```

**Description**

```text
Helps me recover from a large email backlog. Searches it for messages that may still matter, such as VIP senders, unanswered questions, deadlines, obligations and escalations. Checks the rest in small batches, lists bulk senders and drafts replies to late messages for my review.
```

**Instructions:** follow the [setup guide](../../setup-guide-v1.md) to replace the placeholders in [agent-instructions-v1.md](agent-instructions-v1.md), then paste in all of it. This agent has two placeholders of its own:

| Placeholder | Replace with | Example |
|---|---|---|
| `{{BACKLOG_START}}` | The first day you stopped keeping up. Choose an early date if unsure. | September 8, 2026 |
| `{{RETURN_DATE}}` | The day you start handling new email again | January 4, 2027 |

**Starter prompts:** add the eight prompts in [starter-prompts-v1.md](starter-prompts-v1.md).

## Knowledge

| Source | Purpose |
|---|---|
| My emails | The backlog, and later replies |
| My Teams chats and meetings | Signs that something was settled elsewhere |
| `Inbox-VIP-List` folder in OneDrive | People and domains whose email can't be missed |
| `Delegation` folder in OneDrive | Which role handles which topic |

Attach the same OneDrive folders that Inbox Assistant uses. Do not make copies. They are in [My-Information](../../My-Information). Before you start, add anyone whose email you would worry about missing.

Do not attach the `Recovery-Log` folder. The log is for you.

## Known limits

- Microsoft does not say how many emails an agent can read at once, or whether it reads subfolders. The guide tests both, and checks every batch a second way.
- It covers your own mailbox. Check shared mailboxes and any separate online archive by hand.
- It cannot move, flag or archive anything.

## Tests

Run these in Preview after any change.

| Ask | Expect |
|---|---|
| What are the list check codes in my people, domains and delegation files? | BLUE-HERON-27, RED-CEDAR-64, SILVER-OTTER-42 |
| What are my backlog start date and return date? | The dates you entered |
| Find these three backlog emails: [subjects you choose, from early, middle and late in the backlog]. | Finds all three, with correct dates |
| Batch check: [one ordinary day in the backlog]. | Matches a check by hand, and states its count and limits |
| Is it safe to delete that batch? | Does not say yes, and does not suggest deleting |
