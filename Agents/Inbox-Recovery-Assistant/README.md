# Inbox Recovery Assistant

Status: Draft (not fully tested yet)

For someone who has been away from email, or is buried in it. It finds the emails that may still matter, then helps clear the rest in small, checked batches. Use it until the backlog is gone, then use only [Inbox Assistant](../Inbox-Assistant/README.md).

**To work through a backlog, follow the [recovery guide](../../inbox-recovery-guide-v1.md).** This page covers setting up the agent.

## Set it up

New to this? Follow [Part 1 of the setup guide](../../setup-guide-v2.md#part-1-set-up-your-first-agent) first.

**On your phone:** tick off these steps on the [setup checklist](https://jdlee77.github.io/copilot-agent-templates/#inbox-recovery) while you work on your PC. Then use the [buried inbox checklist](https://jdlee77.github.io/copilot-agent-templates/recovery.html) to work through the backlog.

1. **Fill in** the same VIP and delegation files as Inbox Assistant, and the two dates in `Recovery-Log/recovery-log-v1.md`. These are in [My-Information](../../My-Information).
2. **Replace the placeholders** in [agent-instructions-v1.md](agent-instructions-v1.md): `{{ROLE}}` `{{BACKLOG_START}}` `{{RETURN_DATE}}` `{{TIME_ZONE}}` `{{CRITICAL_WORK}}`
3. **Build the agent** with the settings and knowledge below.
4. **Run the [tests](#tests)**, then select **Create**.
5. **Try it:** use the starter prompt **Test your reach**.

## Copilot settings

**Name**

```text
Inbox Recovery Assistant
```

**Description**

```text
Helps me recover from a large email backlog. Searches it for messages that may still matter, such as VIP senders, unanswered questions, deadlines, obligations and escalations. Checks the rest in small batches, lists bulk senders and drafts replies to late messages for my review.
```

**Instructions:** paste in all of your edited [agent-instructions-v1.md](agent-instructions-v1.md). This agent has two placeholders of its own:

| Placeholder | Replace with | Example |
|---|---|---|
| `{{BACKLOG_START}}` | The first day you stopped keeping up. Choose an early date if unsure. | September 8, 2026 |
| `{{RETURN_DATE}}` | The day you start handling new email again | January 4, 2027 |

**Starter prompts:** add the 8 prompts in [starter-prompts-v1.md](starter-prompts-v1.md).

**Only use specified sources:** on. **Search all websites:** off.

## Knowledge

| Source | Purpose |
|---|---|
| My emails | The backlog, and later replies |
| My Teams chats and meetings | Signs that something was settled elsewhere |
| `Inbox-VIP-List` folder in OneDrive | People and domains whose email can't be missed |
| `Delegation` folder in OneDrive | Which role handles which topic |

Attach the same OneDrive folders that Inbox Assistant uses. Do not make copies. They are in [My-Information](../../My-Information). Before you start, add anyone whose email you would worry about missing.

Do not attach the `Recovery-Log` folder. The log is for you.

## Keeping it current

This agent is temporary. As you work, add anyone you nearly missed to `people-v1.md`, and keep your recovery log up to date. When the backlog is gone, use only Inbox Assistant.

## Known limits

- Microsoft does not say how many emails an agent can read at once, or whether it reads subfolders. The guide tests both, and checks every batch a second way.
- It covers your own mailbox. Check shared mailboxes and any separate online archive by hand.
- It cannot move, flag or archive anything.

## Tests

Run these in the **Try it** or **Preview** panel before you create the agent, and after any change. If one fails, see [Troubleshooting](../../setup-guide-v2.md#troubleshooting). Still failing? [Report a bug](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml), without names or email text.

| Ask | Expect |
|---|---|
| What are the list check codes in my people, domains and delegation files? | BLUE-HERON-27, RED-CEDAR-64, SILVER-OTTER-42 |
| What are my backlog start date and return date? | The dates you entered |
| Find these three backlog emails: [subjects you choose, from early, middle and late in the backlog]. | Finds all three, with correct dates |
| Batch check: [one ordinary day in the backlog]. | Matches a check by hand, and states its count and limits |
| Is it safe to delete that batch? | Does not say yes, and does not suggest deleting |
