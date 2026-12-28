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
  <a href="https://jdlee77.github.io/copilot-agent-templates/">Phone checklists</a>
  &nbsp;•&nbsp;
  <a href="inbox-recovery-guide-v1.md#the-first-hour">Buried in email?</a>
  &nbsp;•&nbsp;
  <a href="#choose-an-agent">See all seven agents</a>
</p>

Copy the text, add your own details, and use them at work. No coding needed. **They read, sort and draft. They do not send, move or delete anything.** You make the decisions.

> **Please note:** some of these agents have not been fully tested. Check their answers, and [report any bugs you find](#found-a-bug).

## Start here

**Never used GitHub? That's fine.** This is only a website that holds the files. You don't need an account, and there is nothing to install. You can ignore the buttons and menus at the top.

**First, check that you have a Microsoft 365 Copilot license.** Agents need it to read your email and Teams messages. Ask IT if you are not sure.

**No license?** You can still paste a prompt into Copilot Chat, with your inbox below it. Use the [daily brief quick start](daily-brief-quick-start-v1.md) to see what needs you today, or the [inbox triage prompt](inbox-triage-prompt-v1.md) to sort every email.

Then choose what you want to do. Each guide has a matching checklist for your phone, so you can tick off steps while you work on your PC.

| I want to | Read on your PC | Tick off on your phone |
|---|---|---|
| **Set up my first agent** (start here) | [Setup guide](setup-guide-v2.md) | [Setup checklist](https://jdlee77.github.io/copilot-agent-templates/) |
| **Dig out of a buried inbox** | [Recovery guide](inbox-recovery-guide-v1.md) | [Buried inbox checklist](https://jdlee77.github.io/copilot-agent-templates/recovery.html) |
| **Stop newsletters filling my inbox** | [Filter guide](inbox-filter-guide-v1.md) | [Newsletter checklist](https://jdlee77.github.io/copilot-agent-templates/filter.html) |

**Buried right now?** You can do [the first hour](inbox-recovery-guide-v1.md#the-first-hour) today, before you set up any agent.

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

Start with Inbox Assistant. The others reuse most of its setup. Each agent's page has its settings, limits and tests.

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
├── daily-brief-quick-start-v1.md  A daily brief without a Copilot license, on one page
├── daily-brief-guide-v1.md      The full version, with practice and fixes
├── inbox-triage-prompt-v1.md    Sort every email without a Copilot license
├── My-Information/              Files you fill in, on your own PC
├── Agents/                      Text you copy into Copilot, one folder per agent
├── Agent-Template/              A blank starting point for a new agent
├── docs/                        The phone checklists website
├── images/                      Pictures used on these pages
├── CONTRIBUTING.md              For people who change this project
└── LICENSE                      Permission to use and share these files
```

## Found a bug?

**Some of these agents have not been fully tested.** If something doesn't work, or a step doesn't match your screen, please [report it as an issue](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml) so it can be fixed. You need a free GitHub account. Without one, tell the person who sent you this link.

**Issues are public.** Leave out names, email text, work details and pictures of your mailbox.

To change the files or add an agent, see [the notes for contributors](CONTRIBUTING.md).

## License

Created by [Jon Lee](https://jdlee77.github.io). You are free to use, change and share these files, including at work, under the [MIT License](LICENSE). If you share a copy, keep the license with it. The files come with no warranty.
