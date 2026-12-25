<p align="center">
  <img src="images/header.png" alt="A messy pile of emails, chats, meetings, notes and tasks being sorted into four lists: Must do, Delegate, This week and FYI" width="100%">
</p>

<h1 align="center">Copilot Agent Templates</h1>

<p align="center">
  <strong>Turn a buried inbox into a short list of what needs you.</strong><br>
  Seven ready-made Microsoft 365 Copilot assistants for email, chats, meetings, notes and tasks.
</p>

<p align="center">
  <a href="setup-guide-v2.md"><strong>Set up your first agent</strong></a>
  &nbsp;•&nbsp;
  <a href="https://jdlee77.github.io/copilot-agent-templates/">Phone checklist</a>
  &nbsp;•&nbsp;
  <a href="inbox-recovery-guide-v1.md#the-first-hour">Buried in email?</a>
  &nbsp;•&nbsp;
  <a href="#choose-an-agent">See all seven agents</a>
</p>

Copy the text, add your own details, and use them at work. No coding needed. **They read, sort and draft. They do not send, move or delete anything.** You make the decisions.

## Start here

**Never used GitHub? That's fine.** This is only a website that holds the files. You don't need an account, and there is nothing to install.

1. **Check that you have a Microsoft 365 Copilot license.** Agents need it to read your email and Teams messages. Ask IT if you are not sure.
2. **Open the [setup guide](setup-guide-v2.md) and follow it from the top.** It shows you how to download the files, what to type and where to click, until your first agent works.

**Too many newsletters?** The [inbox filter guide](inbox-filter-guide-v1.md) moves them out of your inbox, and gives you a short ranked list of what was useful.

**Prefer a checklist?** Open the [phone checklist](https://jdlee77.github.io/copilot-agent-templates/) on your phone, and tick off each step while you work on your PC.

You can ignore everything else on this page, including the buttons and menus at the top.

**Buried in email after time away?** Read [the first hour](inbox-recovery-guide-v1.md#the-first-hour) of the inbox recovery guide. You can start it today, before you set up any agent.

## What you get

Ask Inbox Assistant to triage your inbox, and it sorts your email like this. (This is a made-up example.)

> **MUST DO**
> - **Morgan Rivers, "Budget sign-off":** needs your approval by Thursday, January 14, 2027. *Why: VIP rule, Direct.*
>
> **DELEGATE**
> - **Course registration question:** Training coordinator can answer.
>
> **THIS WEEK**
> - **Draft agenda for review:** no deadline stated.
>
> **FYI / ARCHIVE**
> - 14 newsletters, 6 meeting notices

## Choose an agent

Start with Inbox Assistant. The others reuse most of its setup.

| Agent | Use it to | Status |
|---|---|---|
| [Inbox Assistant](Agents/Inbox-Assistant/README.md) | Find the few emails that need you, get a daily brief and track follow-ups | Testing |
| [Inbox Recovery Assistant](Agents/Inbox-Recovery-Assistant/README.md) | Work through a large backlog without missing what still matters | Draft |
| [Inbox Filter Assistant](Agents/Inbox-Filter-Assistant/README.md) | Keep newsletters and notices out of your inbox, and get a ranked digest of what's useful | Draft |
| [Teams Chat Assistant](Agents/Teams-Chat-Assistant/README.md) | Find requests in Teams chats and catch up on long conversations | Draft |
| [Meeting Assistant](Agents/Meeting-Assistant/README.md) | Prepare for meetings, summarize them and draft follow-up | Draft |
| [OneNote Assistant](Agents/OneNote-Assistant/README.md) | Find answers in your notes and clean up rough ones | Draft |
| [Planner Assistant](Agents/Planner-Assistant/README.md) | Decide what to work on, using plans exported to Excel | Draft |

**Draft** means written but not yet tested in Copilot. **Testing** means someone is trying it now. Run each agent's tests before you rely on it.

## Keep your information private

This project is public. **Fill in the copy on your PC, and never upload it to this website.** It will contain real names and work details. Check that your organization allows Copilot to be used this way.

## What is in the folders

```text
copilot-agent-templates/
├── README.md                    You are here
├── setup-guide-v2.md            How to set up an agent, step by step
├── inbox-recovery-guide-v1.md   How to work through a large email backlog
├── inbox-filter-guide-v1.md     How to filter newsletters and rank what's useful
├── My-Information/              Files you fill in, on your own PC
├── Agents/                      Text you copy into Copilot, one folder per agent
├── Agent-Template/              A blank starting point for a new agent
├── docs/                        The phone checklist website
├── images/                      Pictures used on these pages
├── CONTRIBUTING.md              For people who change this project
└── LICENSE                      Permission to use and share these files
```

## Help improve it

If a step is confusing or does not match your screen, tell the person who sent you this link. If you have a GitHub account, you can also select **Issues** at the top of the page and write to us there. **Issues are public,** so leave out names, email text and pictures of your mailbox.

To change the files or add an agent, see [the notes for contributors](CONTRIBUTING.md).

## License

Created by [Jon Lee](https://jdlee77.github.io). You are free to use, change and share these files, including at work, under the [MIT License](LICENSE). If you share a copy, keep the license with it. The files come with no warranty.
