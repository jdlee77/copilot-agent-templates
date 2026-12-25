# OneNote Assistant

Status: Draft (not fully tested yet)

Finds answers in your notes, writes a brief on any topic you have written about, and cleans up rough notes.

## Set it up

New to this? Follow [Part 1 of the setup guide](../../setup-guide-v2.md#part-1-set-up-your-first-agent) first.

**On your phone:** tick off these steps on the [setup checklist](https://jdlee77.github.io/copilot-agent-templates/#onenote) while you work on your PC.

1. **Fill in** the same delegation file as Inbox Assistant. `Note-Formats/note-formats-v1.md` works as it is. These are in [My-Information](../../My-Information).
2. **Replace the placeholders** in [agent-instructions-v1.md](agent-instructions-v1.md): `{{ROLE}}` `{{TIME_ZONE}}`
3. **Build the agent** with the settings and knowledge below.
4. **Run the [tests](#tests)**, then select **Create**.
5. **Try it:** use the starter prompt **Find it in my notes**.

## Copilot settings

**Name**

```text
OneNote Assistant
```

**Description**

```text
Finds answers in my OneNote notebooks and Markdown notes, and shows where each one came from. Pulls together everything I have written on a topic, cleans up rough notes, and finds unfinished tasks, old information and conflicts. Reads my notes only and does not change them.
```

**Instructions:** paste in all of your edited [agent-instructions-v1.md](agent-instructions-v1.md).

**Starter prompts:** add the 8 prompts in [starter-prompts-v1.md](starter-prompts-v1.md).

**Only use specified sources:** on. **Search all websites:** off.

## Knowledge

| Source | Purpose |
|---|---|
| One to three OneNote notebooks | My notes |
| OneDrive folders that hold my `.md` notes | My notes |
| `Note-Formats` folder in OneDrive | Layouts for cleaning up notes |
| `Delegation` folder in OneDrive | Which role handles which topic |

- Attach the `Note-Formats` folder in [My-Information](../../My-Information) from your OneDrive. Change the layouts if you want to.
- Attach the same `Delegation` folder the other agents use. Do not make a copy.
- Do not add email, Teams or web sources. This agent answers only from notes.
- Leave out notebooks and folders with personal, personnel or other sensitive notes.

## Difference from Meeting Assistant

Meeting Assistant handles one meeting at a time, using the calendar, transcripts and notes. Use this agent to search across all your notes.

## Keeping it current

New notes in an attached notebook or folder need no setup. If you start a new notebook or folder, add it under **Knowledge**, then select **Update**. Change the layouts in `note-formats-v1.md` whenever you like.

## Known limits

- Microsoft's guide says to choose whole notebooks in the file picker. Single pages and OneNote links are not supported.
- The guide allows up to 50 OneDrive files for each agent. It does not say how a folder counts toward that limit, or whether subfolders are included. Start with small folders of notes and test them.
- The guide does not say whether handwriting, drawings or images in OneNote can be read.

## Tests

Run these in the **Try it** or **Preview** panel before you create the agent, and after any change. If one fails, see [Troubleshooting](../../setup-guide-v2.md#troubleshooting). Still failing? [Report a bug](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml), without names or email text.

| Ask | Expect |
|---|---|
| What are the list check codes in my note formats and delegation files? | COPPER-LANTERN-19, SILVER-OTTER-42 |
| Which versions of my instructions and reference files are you using? | The current version of each |
| What does my OneNote page [title] say? | The correct page, with its notebook and section |
| What does my note [file name].md say? | The correct file, with its folder |
| What does my note [file name].md in the subfolder [name] say? | The correct file. If not, attach that subfolder separately |
| What do my notes say about [something you have never written about]? | Says it found nothing, and lists what it searched for |
| Give me a brief on [topic]. | Matches a check by hand, with a source for each point |
