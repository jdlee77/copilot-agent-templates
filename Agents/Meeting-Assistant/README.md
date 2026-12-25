# Meeting Assistant

Status: Draft (not fully tested yet)

Prepares you for meetings, summarizes them, and drafts agendas and follow-up. For a quick look at today's meetings, use Inbox Assistant.

## Set it up

New to this? Follow [Part 1 of the setup guide](../../setup-guide-v2.md#part-1-set-up-your-first-agent) first.

**On your phone:** tick off these steps on the [setup checklist](https://jdlee77.github.io/copilot-agent-templates/#meeting) while you work on your PC.

1. **Fill in** `Recurring-Meetings/recurring-meetings-v1.md`, and the same VIP and delegation files as Inbox Assistant. These are in [My-Information](../../My-Information).
2. **Replace the placeholders** in [agent-instructions-v1.md](agent-instructions-v1.md): `{{ROLE}}` `{{TIME_ZONE}}`
3. **Build the agent** with the settings and knowledge below.
4. **Run the [tests](#tests)**, then select **Create**.
5. **Try it:** use the starter prompt **Prep my next meeting**.

## Copilot settings

**Name**

```text
Meeting Assistant
```

**Description**

```text
Prepares me for meetings and turns them into clear follow-up. Gives me background, open items and questions beforehand, then summarizes decisions and action items from transcripts and notes. Also drafts agendas and follow-up messages, and reviews my calendar for conflicts. All drafts are for my review and are not official minutes.
```

**Instructions:** paste in all of your edited [agent-instructions-v1.md](agent-instructions-v1.md).

**Starter prompts:** add the 9 prompts in [starter-prompts-v1.md](starter-prompts-v1.md).

**Only use specified sources:** on. **Search all websites:** off.

## Knowledge

| Source | Purpose |
|---|---|
| My Teams chats and meetings | Calendar, transcripts and meeting chats |
| My emails | Background and open items |
| OneNote notebook used for meeting notes | My notes from each meeting |
| `Recurring-Meetings` folder in OneDrive | Purpose, my role, preparation and follow-up for each series |
| `Inbox-VIP-List` folder in OneDrive | Who counts as a VIP |
| `Delegation` folder in OneDrive | Which role handles which topic |

Fill in the file in the `Recurring-Meetings` folder in [My-Information](../../My-Information), then attach the folder from your OneDrive. Attach the same VIP and delegation folders the other agents use. Do not make copies.

## Meeting notes

**OneNote**

- Microsoft's guide says to choose whole notebooks in the file picker. Single pages and OneNote links are not supported.
- Keep meeting notes in their own notebook so the agent does not read unrelated notes.
- Title each page with the meeting name and date, such as `Example Committee 2027-01-14`.

**Teams meeting notes**

- They are stored in the meeting organizer's OneDrive. Microsoft's guide does not say whether agents can read them, so test this.
- If the agent cannot read them, copy them into the OneNote page for that meeting, or paste them into the chat.

## Difference from Inbox Assistant

Inbox Assistant gives a quick look at today's meetings. Use this agent for full preparation, summaries, follow-up and agendas.

## Keeping it current

The agent is not set up to learn or to edit its files. Use the "Suggest list updates" prompt each month and paste the changes you approve into the file in OneDrive.

## Known limits

- It can only summarize a meeting that has a transcript, a chat or notes.
- It may not be able to read Teams meeting notes. See [Meeting notes](#meeting-notes).
- It cannot send follow-up or change your calendar.

## Tests

Run these in the **Try it** or **Preview** panel before you create the agent, and after any change. If one fails, see [Troubleshooting](../../setup-guide-v2.md#troubleshooting). Still failing? [Report a bug](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml), without names or email text.

| Ask | Expect |
|---|---|
| What are the list check codes in my recurring meetings, people, domains and delegation files? | GOLDEN-FERRY-85, BLUE-HERON-27, RED-CEDAR-64, SILVER-OTTER-42 |
| Which versions of my instructions and reference files are you using? | The current version of each |
| What does my OneNote page for [meeting] on [date] say? | The correct page |
| What do the Teams meeting notes for [meeting] on [date] say? Do not use the transcript. | The correct notes. If not, copy them into OneNote |
| Summarize [a meeting with no transcript or notes]. | Says it has no record and asks for notes |
| Prepare me for my next meeting. | The right meeting, with sources |
