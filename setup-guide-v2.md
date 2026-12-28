# Setup Guide

Version: v2 (2026-12-25)

A step-by-step manual for setting up these agents in Microsoft 365 Copilot. You do not need to write code, use GitHub, or know anything about building agents.

**Start with one agent.** Part 1 takes you from download to a working Inbox Assistant. The other agents reuse most of that work.

> **Some of these agents have not been fully tested.** Run the tests before you rely on one. If you find a bug, please [report it as an issue](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml). Issues are public, so leave out names, email text and work details.

## Follow along on your phone

Prefer a checklist? Point your phone's camera at this code, or open the [phone checklist](https://jdlee77.github.io/copilot-agent-templates/). It has the same steps, and you can tick them off on your phone while you work on your PC.

<a href="https://jdlee77.github.io/copilot-agent-templates/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/phone-checklist-qr-dark.png">
    <img src="images/phone-checklist-qr-light.png" alt="QR code that opens the phone checklist" width="200">
  </picture>
</a>

The checklist opens in dark or light mode to match this page. You can change it with the **Theme** menu.

The tabs at the top open two more checklists, for [clearing a buried inbox](https://jdlee77.github.io/copilot-agent-templates/recovery.html) and [filtering newsletters](https://jdlee77.github.io/copilot-agent-templates/filter.html). Part 2 of this guide, for the other agents, is at the bottom of the Setup checklist.

## Contents

- [Before you start](#before-you-start)
- [Words used in this guide](#words-used-in-this-guide)
- **Part 1: Set up your first agent**
  - [Step 1: Get the files](#step-1-get-the-files)
  - [Step 2: Write down your details](#step-2-write-down-your-details)
  - [Step 3: Fill in your lists](#step-3-fill-in-your-lists)
  - [Step 4: Add your details to the instructions](#step-4-add-your-details-to-the-instructions)
  - [Step 5: Build the agent](#step-5-build-the-agent)
  - [Step 6: Test it](#step-6-test-it)
  - [Step 7: Create it and start using it](#step-7-create-it-and-start-using-it)
- **Part 2:** [Add another agent](#part-2-add-another-agent)
- **Part 3:** [Keep it working](#part-3-keep-it-working)
- [Troubleshooting](#troubleshooting)
- [Privacy and safety](#privacy-and-safety)

## Before you start

Check that you have:

- [ ] **A Microsoft 365 Copilot license.** Microsoft requires it for agents that read your email and Teams messages. If you are not sure, ask IT: "Do I have a Microsoft 365 Copilot license, and can I create agents?" Without one, use the [daily brief quick start](daily-brief-quick-start-v1.md) or [inbox triage prompt](inbox-triage-prompt-v1.md) instead.
- [ ] **New agent** or **Create agent** in Microsoft 365 Copilot. If neither is there, IT may have turned it off.
- [ ] **Your work OneDrive**, set up on your PC.
- [ ] **Permission.** Check that your organization allows Copilot to be used with your work email and files.

> **Only fill in the copy on your PC.** This website is public, so never upload your filled-in files to it.

## Words used in this guide

| Word | Meaning |
|---|---|
| **Agent** | A version of Copilot set up for one job |
| **Instructions** | The text that tells the agent how to work. You paste it into Copilot. |
| **Knowledge** | What the agent can read, such as your email or a folder |
| **Starter prompts** | Ready-made requests that appear as buttons |
| **Placeholder** | Text in double braces, such as `{{ROLE}}`, that you replace with your own |
| **Check code** | A made-up code in each list file. If the agent can tell you the code, it can read the file. |
| **`.md` file** | A plain text file. It opens in Notepad. |

# Part 1: Set up your first agent

These steps set up **Inbox Assistant**, which sorts your email and finds the few messages that need you.

## Step 1: Get the files

**You do not need a GitHub account, and you do not need to install anything.** GitHub is the website that stores these files. You only use it to download them and to read this guide.

**Download them**

1. Select this link: **[Download the files](../../archive/refs/heads/main.zip)**. A file ending in `.zip` goes to your **Downloads** folder.

   *If the link does not work:* go to the project's main page, select the green **Code** button, then select **Download ZIP** at the bottom of the menu.

**Unpack them**

2. Open **File Explorer** (the yellow folder on your taskbar) and select **Downloads**.
3. Right-click the file `copilot-agent-templates-main.zip`, select **Extract All**, then select **Extract**. A new folder opens.

**Move them to OneDrive**

4. Inside is a folder named `copilot-agent-templates-main`. Right-click it and select **Cut**.
5. On the left side of File Explorer, select your work OneDrive. It is usually named **OneDrive** followed by your organization's name.
6. Right-click an empty space and select **Paste**.

**Show the file endings**

7. At the top of File Explorer, select **View** > **Show** > **File name extensions**. File names now show their endings, such as `.md`.

**Look inside.** You will use two folders:

| Folder | What you do with it |
|---|---|
| `My-Information` | **Fill it in.** The agents read these files. |
| `Agents` | **Copy from it.** You paste this text into Copilot. |

**How to open and change a file**

1. Right-click the file and select **Open with** > **Notepad**. If Notepad is not listed, select **Choose another app**.
2. Make your changes.
3. Press **Ctrl+S** to save, then close it.

> **Tip:** read this guide in your web browser, and use Notepad only for the files you change. In Notepad, the guide shows extra symbols such as `#` and `**`. They are normal.

✅ **Done when:** you can open `my-details-v2.md`, in the `My-Information` folder, in Notepad.

## Step 2: Write down your details

Open `my-details-v2.md` in the `My-Information` folder. In section 1, type your answer after each **My answer:** and save. For example:

| Placeholder | Example answer | How it is used |
|---|---|---|
| `{{ROLE}}` | the Operations Director at Example Agency | "You are the executive assistant to **the Operations Director at Example Agency**." |
| `{{ORG}}` | EA | The short name for your organization |
| `{{EMAIL_DOMAIN}}` | example.org | The part of your work email after the @. Leave out the @. |
| `{{CRITICAL_WORK}}` | customer services | The work that causes the most harm if it stops. Use a plural noun. |
| `{{TIME_ZONE}}` | Eastern Time | Used for meetings and deadlines |

**Check your email domain.** Any email from that domain with you on the To line goes to MUST DO. If most of your email comes from inside your organization, that is too much. Use a narrower domain, such as your department's, or, in Step 4, delete the line in the instructions that starts with `c. An @`.

✅ **Done when:** you have five answers.

## Step 3: Fill in your lists

Inbox Assistant uses three files. A short list is enough to start. You can add to it later.

| File in `My-Information` | What to add | Start with |
|---|---|---|
| `Inbox-VIP-List/people-v1.md` | People whose messages you can't miss | 5 to 10 people |
| `Inbox-VIP-List/domains-v1.md` | Organizations where every sender matters | 0 to 3 domains |
| `Delegation/delegation-v1.md` | Topics other people handle, and topics that are always yours | 5 to 8 topics |

In each file, replace the sample entries with your own. To add an entry, copy a whole sample and change it.

**Before:**

```text
## VIP person: Alex Example
- Email: alex.example@example.org
- Role: Agency director
- Rule: Always
- Expires: None
- Notes: Sample entry. Replace or delete.
```

**After:**

```text
## VIP person: Morgan Rivers
- Email: morgan.rivers@example.org
- Role: Deputy director
- Rule: Direct
- Expires: None
- Notes: Approves my budget requests
```

**Choose one rule for each person or domain:**

| Rule | What happens to their email | Use it for |
|---|---|---|
| **Always** | MUST DO, even if you are only copied | One or two people, such as your manager |
| **Direct** | MUST DO only if it is to you or asks you something | Most people. Used if you leave the rule blank. |
| **Never miss** | Always listed by name, but not automatically MUST DO | People you want to keep an eye on |

**Expires** is the last day the entry applies, written as `2027-03-31`. Use `None` if it is permanent.

**Do not change** the headings, the words before each colon, or the check code. If you have no entries for a file, delete the samples and leave the rest.

✅ **Done when:** you search each file for `Sample` or `sample` and find nothing.

## Step 4: Add your details to the instructions

1. In File Explorer, open the `Agents` folder, then `Inbox-Assistant`. Open `agent-instructions-v1.md` in Notepad.
2. Press **Ctrl+H** to open Replace.
3. In **Find what**, type a placeholder with its braces, such as `{{ROLE}}`.
4. In **Replace with**, type your answer.
5. Select **Replace all**.
6. Repeat for the other four placeholders, then save.

Leave text in `[single brackets]` alone. The agent uses it.

✅ **Done when:** you press **Ctrl+F**, search for `{{`, and find nothing.

## Step 5: Build the agent

Open **[the Inbox Assistant page](Agents/Inbox-Assistant/README.md)** in a second browser tab: hold **Ctrl** and select the link. It has the name and description to copy.

**To copy text from a gray box on that page,** move your mouse over the box and select the copy button (two small squares) in its top right corner.

1. Open Microsoft 365 Copilot and select **New agent**.
2. Select **Skip to configure**, or **Skip**, to fill in the settings yourself.
3. Copy the **Name** and **Description** from the Inbox Assistant page, and paste each into the box with the same name.
4. Go to the file you edited in Step 4. Press **Ctrl+A** to select everything and **Ctrl+C** to copy it. In Copilot, select the **Instructions** box and press **Ctrl+V**.
5. In **Knowledge**, add your sources:
   1. Search for and select **My emails**.
   2. Search for and select **My Teams chats and meetings**.
   3. Select **Browse**, go to your project folder in OneDrive, open `My-Information`, and add the `Inbox-VIP-List` folder.
   4. Do the same for the `Delegation` folder.
6. Turn **Only use specified sources** on, and **Search all websites** off.
7. In **Starter prompts**, add the prompts from [this list](Agents/Inbox-Assistant/starter-prompts-v1.md). Use each heading as the title, and the text in the gray box as the message.

**Add only the folders listed.** Do not add all of `My-Information`.

Labels can differ slightly between versions of Copilot. If you can't add a folder, open it and add the files inside.

✅ **Done when:** all four sources appear under **Knowledge**. New files may say **Preparing** for a few minutes.

## Step 6: Test it

Use the **Try it** or **Preview** panel next to the settings. Test before you rely on it.

**Test 1: Can it read your files?** Ask:

```text
What are the list check codes in my people, domains and delegation files?
```

The answer should be **BLUE-HERON-27**, **RED-CEDAR-64** and **SILVER-OTTER-42**. If one is missing, see [Troubleshooting](#troubleshooting) before you go on.

**Test 2: Does it know your rules?** Use someone you added:

```text
What VIP rule applies to [name], and when does it expire?
```

**Test 3: Does it sort email correctly?**

```text
Triage my inbox since 8 a.m. today. For each MUST DO item, tell me which rule or question put it there.
```

Then look through this morning's email yourself:

- [ ] Did it find everything that needed you?
- [ ] Are the names, dates and requests right?
- [ ] Did it put anything in MUST DO that doesn't belong there?

✅ **Done when:** test 1 gives all three codes, and test 3 matches what you see in Outlook.

## Step 7: Create it and start using it

1. Select **Create**. Microsoft says a new agent is private to you until you share it.
2. Open the agent and select the starter prompt **Triage my inbox**.
3. **For the first week, check it against Outlook each day.** Note what it gets wrong.
4. At the end of the week, use the prompt **Suggest list updates**, and add the suggestions you agree with to your files.

| If it | Change |
|---|---|
| Misses an important person | Add them to `people-v1.md` |
| Puts too much in MUST DO | Change some people from **Always** to **Direct**, or use a narrower email domain |
| Suggests the wrong person to handle something | Correct the topic in `delegation-v1.md` |

**The agent reads, sorts and drafts. It does not send, move or delete anything.** Read every draft before you send it.

# Part 2: Add another agent

Add one at a time, once the last one passes its tests. **You do not need to repeat Step 1 or 2, or fill in the same list twice.**

| Agent | Add it if you |
|---|---|
| [Inbox Recovery Assistant](Agents/Inbox-Recovery-Assistant/README.md) | Have a large backlog. Use it with the [recovery guide](inbox-recovery-guide-v1.md) or its [checklist](https://jdlee77.github.io/copilot-agent-templates/recovery.html). |
| [Inbox Filter Assistant](Agents/Inbox-Filter-Assistant/README.md) | Get too many newsletters and notices. Use it with the [filter guide](inbox-filter-guide-v1.md) or its [checklist](https://jdlee77.github.io/copilot-agent-templates/filter.html). |
| [Teams Chat Assistant](Agents/Teams-Chat-Assistant/README.md) | Lose track of requests in Teams |
| [Meeting Assistant](Agents/Meeting-Assistant/README.md) | Need preparation, summaries and follow-up for meetings |
| [OneNote Assistant](Agents/OneNote-Assistant/README.md) | Have years of notes and can't find things in them |
| [Planner Assistant](Agents/Planner-Assistant/README.md) | Manage plans in Planner, and can export them to Excel |

For each one:

1. **Fill in any new files** it needs, from the first table below.
2. **Replace its placeholders** (Step 4), using the second table.
3. **Build it** (Step 5) with the text on its own page and the sources in the third table.
4. **Test it** with the tests on its page (Step 6), then select **Create**.

### New files to fill in

| Agent | File in `My-Information` | What to add | Start with |
|---|---|---|---|
| Inbox Recovery Assistant | `Recovery-Log/recovery-log-v1.md` | Your two dates. Do not attach this file. | 2 dates |
| Inbox Filter Assistant | `Inbox-Filter/interests-v1.md` | Work topics, each with a weight | 6 to 10 topics |
| Teams Chat Assistant | None | | |
| Meeting Assistant | `Recurring-Meetings/recurring-meetings-v1.md` | Meetings you prepare for or follow up on | 5 meetings |
| OneNote Assistant | `Note-Formats/note-formats-v1.md` | Nothing. The layouts work as they are. | |
| Planner Assistant | `Plans/plans-v1.md` | Your plans, and your name as Planner shows it | 1 to 3 plans |

### Placeholders to replace

| Agent | Placeholders |
|---|---|
| Inbox Assistant | `{{ROLE}}` `{{ORG}}` `{{EMAIL_DOMAIN}}` `{{CRITICAL_WORK}}` `{{TIME_ZONE}}` |
| Inbox Recovery Assistant | `{{ROLE}}` `{{CRITICAL_WORK}}` `{{TIME_ZONE}}` `{{BACKLOG_START}}` `{{RETURN_DATE}}` |
| Inbox Filter Assistant | `{{ROLE}}` `{{CRITICAL_WORK}}` `{{TIME_ZONE}}` |
| Teams Chat Assistant | `{{ROLE}}` `{{CRITICAL_WORK}}` `{{TIME_ZONE}}` |
| Meeting Assistant | `{{ROLE}}` `{{TIME_ZONE}}` |
| OneNote Assistant | `{{ROLE}}` `{{TIME_ZONE}}` |
| Planner Assistant | `{{ROLE}}` `{{CRITICAL_WORK}}` `{{TIME_ZONE}}` |

### Sources to add

| Agent | Folders from `My-Information` | Other sources |
|---|---|---|
| Inbox Assistant | `Inbox-VIP-List`, `Delegation` | My emails, My Teams chats and meetings |
| Inbox Recovery Assistant | `Inbox-VIP-List`, `Delegation` | My emails, My Teams chats and meetings |
| Inbox Filter Assistant | `Inbox-Filter`, `Inbox-VIP-List` | My emails |
| Teams Chat Assistant | `Inbox-VIP-List`, `Delegation` | My Teams chats and meetings |
| Meeting Assistant | `Recurring-Meetings`, `Inbox-VIP-List`, `Delegation` | My emails, My Teams chats and meetings, a OneNote notebook |
| OneNote Assistant | `Note-Formats`, `Delegation` | OneNote notebooks, folders of your own `.md` notes |
| Planner Assistant | `Plans`, `Delegation` | My emails, My Teams chats and meetings, a folder of Planner exports |

Agents share these folders, so do not make copies. One change then reaches every agent.

**For OneNote,** use **Browse** and choose a whole notebook. Single pages and OneNote links are not supported.

### Check codes

| File | Check code |
|---|---|
| People | BLUE-HERON-27 |
| Domains | RED-CEDAR-64 |
| Delegation | SILVER-OTTER-42 |
| Recurring meetings | GOLDEN-FERRY-85 |
| Note formats | COPPER-LANTERN-19 |
| Plans | PURPLE-ANCHOR-56 |
| Interests | AMBER-FALCON-31 |
| Filtered senders | INDIGO-MAPLE-58 |

# Part 3: Keep it working

### Change a list

1. Edit the file in `My-Information` and save it.
2. Wait a few minutes for OneDrive to update.
3. Ask the agent about the entry you changed, to confirm it sees the new version.

### Change an agent's instructions

1. In your OneDrive folder, edit the agent's `agent-instructions-v1.md` and save it.
2. In Copilot, find the agent under **All agents**, select **More** (**...**), then **Edit**.
3. Replace everything in **Instructions** with your new version.
4. Test it, then select **Update**. **Your changes do not take effect until you do.**

Changing the file does not change the agent. You must paste it in each time.

### Get a newer version of this project

1. Repeat Step 1, but put the files in a **new** folder.
2. Compare the version numbers in the file names with yours.
3. Take the newer instructions, and replace the placeholders again. **Do not copy the new `My-Information` folder over yours.** It would replace your lists with samples.

### Routine

| When | Do this |
|---|---|
| Each week | Use **Suggest list updates** in the agents that have it, and add what you agree with |
| Each month | Delete expired entries, and run the agent's tests again |
| Before a big change | Copy the old file to an `Archive` folder outside `My-Information`, so the agent does not read both |

### Remove an agent

In **All agents**, select **More** (**...**), then **Delete**. This is permanent, but your files are not affected.

# Troubleshooting

| Problem | Try this |
|---|---|
| The download is blocked | Ask IT, or ask the person who sent you the link to send the files another way |
| I can't find the folder I extracted | In File Explorer, select **Downloads** and look for `copilot-agent-templates-main`. There may be one folder inside another with the same name. Use the inner one. |
| A page here says "404" or "not found" | Select your browser's **Back** button, and start again from the project's main page |
| I selected a pencil icon, and it asks me to sign in or "fork" | That edits files on the website. Go back, and edit the copy on your PC. |
| **New agent** is missing | Ask IT whether you have a Microsoft 365 Copilot license and can create agents |
| **My emails** or **My Teams chats and meetings** is missing | These need a Microsoft 365 Copilot license. Ask IT. |
| A check code is missing | Wait a few minutes until the file no longer says **Preparing**, then ask again. If it is still missing, remove the folder and add it again. |
| It still can't read a file | Microsoft does not list `.md` as a supported file type, although it has worked. Change the file ending from `.md` to `.txt`, and add the folder again. |
| The file is named `people-v1.md.txt` | Notepad added `.txt`. That is fine if the agent can read it. Otherwise rename it to remove one ending. |
| The answers mention sample people | Delete the sample entries from your lists |
| The answers contain `{{ROLE}}` or other braces | You missed a placeholder. Repeat Step 4, and paste the instructions in again. |
| The instructions don't fit | The limit is 8,000 characters. Shorten your answers for `{{ROLE}}` and `{{CRITICAL_WORK}}`. |
| It uses an old version of a list | Look for two versions in the folder. Move the old one to `Archive`. |
| My instruction changes did nothing | Open the agent, select **Edit**, and check that you selected **Update** |
| It misses some emails | Ask for a shorter period, such as four hours. Agents may not see everything in a busy mailbox. |
| My ticks on the phone checklist are gone | They are saved in one browser on one phone. Use the same browser, and not a private window. |
| Answers are slow or vague | Start a new chat, and ask for one thing at a time |

If that does not help, test with one source at a time. Remove the others, check that it works, then add them back.

**Still not working?** It may be a bug. Please [report it as an issue](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml). You need a free GitHub account. Issues are public, so leave out names, email text and work details.

# Privacy and safety

- **Keep your filled-in files in your work OneDrive.** They name real people. Do not email them, or put them on GitHub.
- **To share this project,** send people the link to it, never your edited copy.
- **Think before you share an agent.** People you share it with cannot see your email, but your instructions describe your role, and they may be able to see attached files. It is better for each person to set up their own.
- **Check important answers.** Follow the link to the original message. The agent can miss things or get them wrong.
- **Treat suspicious email as suspicious,** even if the agent calls it urgent. Do not click links to check.
- **Records rules still apply** to your email, and may apply to Copilot chats and drafts. Ask your records staff if you are not sure.

## Where this comes from

The Copilot steps follow Microsoft's guides to [building an agent](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/agent-builder-build-agents), [adding knowledge](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/agent-builder-add-knowledge), [sharing and managing agents](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/agent-builder-share-manage-agents) and [license requirements](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/prerequisites). Microsoft changes these often, so your screen may look different.
