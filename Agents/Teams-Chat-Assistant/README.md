# Teams Chat Assistant

Status: Draft (not fully tested yet)

Finds the Teams conversations that need you, catches you up on long ones and tracks what you promised.

## Set it up

New to this? Follow [Part 1 of the setup guide](../../setup-guide-v2.md#part-1-set-up-your-first-agent) first.

**On your phone:** tick off these steps on the [setup checklist](https://jdlee77.github.io/copilot-agent-templates/#teams-chat) while you work on your PC.

1. **Fill in** the same VIP and delegation files as Inbox Assistant. There is nothing new to add. These are in [My-Information](../../My-Information).
2. **Replace the placeholders** in [agent-instructions-v1.md](agent-instructions-v1.md): `{{ROLE}}` `{{TIME_ZONE}}` `{{CRITICAL_WORK}}`
3. **Build the agent** with the settings and knowledge below.
4. **Run the [tests](#tests)**, then select **Create**.
5. **Try it:** use the starter prompt **Triage my chats**.

## Copilot settings

**Name**

```text
Teams Chat Assistant
```

**Description**

```text
Triages my Teams chats to find the few conversations that truly need me. Sorts them into Check First, Must Do, Delegate, This Week and FYI using my VIP list and triage rules. Also catches me up on long conversations, tracks commitments and drafts replies for my review.
```

**Instructions:** paste in all of your edited [agent-instructions-v1.md](agent-instructions-v1.md).

**Starter prompts:** add the 8 prompts in [starter-prompts-v1.md](starter-prompts-v1.md).

**Only use specified sources:** on. **Search all websites:** off.

## Knowledge

| Source | Purpose |
|---|---|
| My Teams chats and meetings | Triage, catch-up, commitments and drafts |
| `Inbox-VIP-List` folder in OneDrive | People and domains whose messages can't be missed |
| `Delegation` folder in OneDrive | Which role handles which topic |

Attach the same OneDrive folders that Inbox Assistant uses. Do not make copies. They are in [My-Information](../../My-Information).

## Keeping it current

The agent is not set up to learn or to edit its files. Use the "Suggest list updates" prompt each week and paste the changes you approve into the files in OneDrive.

## Known limits

- Microsoft's guide does not say whether "My Teams chats and meetings" includes team channel posts. Test this first.
- The guide does not say whether agents can see unread status, so triage goes by time period.
- If channels are not covered, up to five specific chats or channels can be added as knowledge. The guide does not say whether that can be combined with "My Teams chats and meetings".

## Tests

Run these in the **Try it** or **Preview** panel before you create the agent, and after any change. If one fails, see [Troubleshooting](../../setup-guide-v2.md#troubleshooting). Still failing? [Report a bug](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml), without names or email text.

| Ask | Expect |
|---|---|
| What are the list check codes in my people, domains and delegation files? | BLUE-HERON-27, RED-CEDAR-64, SILVER-OTTER-42 |
| Which versions of my instructions, people, domains and delegation files are you using? | The current version of each |
| Summarize the latest post in [team channel], with a link. | The correct post. If not, channels are not covered |
| Summarize my latest one-to-one chat with [name], with a link. | The correct chat |
| Triage my Teams chats since 8 a.m. today. For each MUST DO item, tell me which rule or question put it there. | Matches a check by hand |
