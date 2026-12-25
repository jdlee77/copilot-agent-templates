# Setup Guide

Version: v1 (2026-12-24)

How to set up these agents with your own information. You edit files on your PC, then add them to Copilot. Everything you fill in is in one folder: `My-Information`.

## Before you start

You need:

- Microsoft 365 Copilot with **New agent** or **Create agent**. Email, Teams and OneDrive sources depend on your license and IT settings.
- Your work OneDrive.
- A text editor, such as Notepad.

Check that your organization allows this use of Copilot. **Never put your filled-in files in a shared or public place, including GitHub.**

## Step 1: Copy the files to your PC

1. On GitHub, select **Code**, then **Download ZIP**. If you were sent a ZIP file, use that.
2. Unzip it, and move the unzipped folder into your work OneDrive.

To edit a file, right-click it, select **Open with**, then **Notepad**. Save with the same name. If Windows shows the file as `people-v1.md.txt`, rename it to remove `.txt`.

## Step 2: Fill in your details

Open `My-Information/my-details-v1.md` and complete section 1. The other sections are a checklist for later steps.

## Step 3: Fill in your lists

Edit these files in `My-Information`. In each one, replace the sample entries with yours and delete any samples left over. Keep the headings, field names and the check code, because the agents and the tests use them.

| File | What to add | Start with |
|---|---|---|
| `Inbox-VIP-List/people-v1.md` | People whose messages you can't miss | 5 to 10 people |
| `Inbox-VIP-List/domains-v1.md` | Organizations where every sender matters | 0 to 3 domains |
| `Delegation/delegation-v1.md` | Topics other roles handle, and topics that are always yours | 5 to 8 topics |
| `Recurring-Meetings/recurring-meetings-v1.md` | Meetings you prepare for or follow up on | 5 meetings |
| `Plans/plans-v1.md` | Planner plans you want help with, and your name in Planner | 1 to 3 plans |
| `Note-Formats/note-formats-v1.md` | Page layouts for your notes | No change needed |

**VIP rules:** choose one for each person or domain.

| Rule | What happens |
|---|---|
| Always | MUST DO, even if you are only copied. Use it for very few people. |
| Direct | MUST DO only if the message is to you or asks you something. Used when the rule is blank. |
| Never miss | Always listed by name, but not automatically MUST DO. |

**Dates:** write them as YYYY-MM-DD. Use `None` in **Expires** for a permanent entry.

**Names:** write people's names as they appear in Teams.

## Step 4: Add your details to the instructions

For each agent you want, open `Agents/[agent name]/agent-instructions-v1.md` in Notepad. Press **Ctrl+H** and replace each placeholder with your answer from `my-details-v1.md`. Type the whole placeholder, including the double braces.

| Agent | Placeholders to replace |
|---|---|
| Inbox Assistant | `{{ROLE}}` `{{ORG}}` `{{EMAIL_DOMAIN}}` `{{CRITICAL_WORK}}` `{{TIME_ZONE}}` |
| Inbox Recovery Assistant | `{{ROLE}}` `{{CRITICAL_WORK}}` `{{TIME_ZONE}}` `{{BACKLOG_START}}` `{{RETURN_DATE}}` |
| Teams Chat Assistant | `{{ROLE}}` `{{CRITICAL_WORK}}` `{{TIME_ZONE}}` |
| Planner Assistant | `{{ROLE}}` `{{CRITICAL_WORK}}` `{{TIME_ZONE}}` |
| Meeting Assistant | `{{ROLE}}` `{{TIME_ZONE}}` |
| OneNote Assistant | `{{ROLE}}` `{{TIME_ZONE}}` |

Then search for `{{`. If nothing is found, you are done. Leave text in `[single brackets]` alone. The agent uses it.

## Step 5: Create the agents

Start with Inbox Assistant, and test it before you add another. Add Inbox Recovery Assistant only if you have a large backlog, and use it with the [recovery guide](inbox-recovery-guide-v1.md). For each agent:

1. In Microsoft 365 Copilot, select **New agent**, then **Skip** to set it up yourself.
2. Copy the name and description from the agent's `README.md`.
3. Paste all of your edited `agent-instructions-v1.md` into **Instructions**.
4. Under **Knowledge**, add the sources in the table below. For folders, browse to them in OneDrive and attach the folder.
5. Under **Starter Prompts**, add the prompts from `starter-prompts-v1.md`.
6. Run the tests in the agent's `README.md`. Create the agent when they pass.

| Agent | Folders from `My-Information` | Other sources |
|---|---|---|
| [Inbox Assistant](Agents/Inbox-Assistant/README.md) | `Inbox-VIP-List`, `Delegation` | My emails, My Teams chats and meetings |
| [Inbox Recovery Assistant](Agents/Inbox-Recovery-Assistant/README.md) | `Inbox-VIP-List`, `Delegation` | My emails, My Teams chats and meetings |
| [Teams Chat Assistant](Agents/Teams-Chat-Assistant/README.md) | `Inbox-VIP-List`, `Delegation` | My Teams chats and meetings |
| [Meeting Assistant](Agents/Meeting-Assistant/README.md) | `Recurring-Meetings`, `Inbox-VIP-List`, `Delegation` | My emails, My Teams chats and meetings, a OneNote notebook |
| [OneNote Assistant](Agents/OneNote-Assistant/README.md) | `Note-Formats`, `Delegation` | OneNote notebooks, folders of `.md` notes |
| [Planner Assistant](Agents/Planner-Assistant/README.md) | `Plans`, `Delegation` | My emails, My Teams chats and meetings, a folder of Planner exports |

Agents share the same folders, so do not make copies. Do not attach the whole `My-Information` folder, or the `Recovery-Log` folder.

## Step 6: Check that the agent can read your files

In **Preview**, ask: `What are the list check codes in your reference files?` Compare the answer with these.

| File | Check code |
|---|---|
| People | BLUE-HERON-27 |
| Domains | RED-CEDAR-64 |
| Delegation | SILVER-OTTER-42 |
| Recurring meetings | GOLDEN-FERRY-85 |
| Note formats | COPPER-LANTERN-19 |
| Plans | PURPLE-ANCHOR-56 |

If a code is missing, wait a few minutes and ask again. Then attach the folder again. Microsoft does not list `.md` as a supported type here, although it has worked. If yours cannot be read, change the file ending to `.txt` and attach it again.

## Keep it current

| When | Do this |
|---|---|
| Someone's role or priority changes | Edit the file in `My-Information`, save it, then ask the agent about that entry to confirm it sees the change |
| A temporary entry ends | Delete it. The agent ignores expired entries and reminds you. |
| You change an agent's instructions | Edit your copy, then paste all of it into Copilot again. Instructions do not update on their own. |
| You make a big change to a file | Copy the old one to an `Archive` folder outside `My-Information`, then raise the version number in the file name and in the Version line |

## Keep it safe

- Keep your filled-in copy in your work OneDrive only.
- Do not share an agent without checking who can then see its files.
- To share this project, send the original download, never your edited copy.
- The agents only read and draft. Check every draft before you send it.
