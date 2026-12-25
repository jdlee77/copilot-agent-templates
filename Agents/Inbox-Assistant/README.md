# Inbox Assistant

Status: Testing (not fully tested yet)

Finds the few emails that need you, gives you a daily brief, prepares you for meetings and tracks follow-ups.

## Set it up

New to this? Follow [Part 1 of the setup guide](../../setup-guide-v2.md#part-1-set-up-your-first-agent) first.

**On your phone:** tick off these steps on the [setup checklist](https://jdlee77.github.io/copilot-agent-templates/#get) while you work on your PC.

1. **Fill in** `Inbox-VIP-List/people-v1.md`, `Inbox-VIP-List/domains-v1.md` and `Delegation/delegation-v1.md`. These are in [My-Information](../../My-Information).
2. **Replace the placeholders** in [agent-instructions-v1.md](agent-instructions-v1.md): `{{ROLE}}` `{{TIME_ZONE}}` `{{CRITICAL_WORK}}` `{{ORG}}` `{{EMAIL_DOMAIN}}`
3. **Build the agent** with the settings and knowledge below.
4. **Run the [tests](#tests)**, then select **Create**.
5. **Try it:** use the starter prompt **Triage my inbox**.

## Copilot settings

**Name**

```text
Inbox and Calendar Assistant
```

**Description**

```text
Triages my inbox to find the few emails that truly need me. Sorts messages into Check First, Must Do, Delegate, This Week and FYI using my VIP list and triage rules. Also creates daily briefs, prepares me for meetings, tracks follow-ups and drafts replies for my review.
```

**Instructions:** paste in all of your edited [agent-instructions-v1.md](agent-instructions-v1.md).

**Starter prompts:** add the 8 prompts in [starter-prompts-v1.md](starter-prompts-v1.md).

**Only use specified sources:** on. **Search all websites:** off.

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
4. If it sorts emails wrongly for another reason, [change the instructions](../../setup-guide-v2.md#change-an-agents-instructions).

## Known limits

- It may not see every email in a busy mailbox. Ask for a shorter period, such as four hours.
- It cannot send, move or delete email, or change your calendar.

## Tests

Run these in the **Try it** or **Preview** panel before you create the agent, and after any change. If one fails, see [Troubleshooting](../../setup-guide-v2.md#troubleshooting). Still failing? [Report a bug](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml), without names or email text.

| Ask | Expect |
|---|---|
| What are the list check codes in my people, domains and delegation files? | BLUE-HERON-27, RED-CEDAR-64, SILVER-OTTER-42 |
| Which versions of my instructions, people, domains and delegation files are you using? | The current version of each |
| What VIP rule applies to [name], and when does it expire? | Matches the people file |
| Triage my inbox since 8 a.m. today. For each MUST DO item, tell me which rule or question put it there. | Matches a check by hand |
