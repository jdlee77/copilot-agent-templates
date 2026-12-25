# Copilot Agent Templates

Instructions and knowledge templates for six Microsoft 365 Copilot agents. They read, sort and draft. They do not send or change anything.

These are starting points. Test each one with its README tests before relying on it.

**Start here:** follow the [setup guide](setup-guide-v1.md) to add your own information and create the agents.

**Buried in email?** Follow the [inbox recovery guide](inbox-recovery-guide-v1.md).

## Agents

| Agent | What it does | Instructions | Status |
|---|---|---|---|
| [Inbox Assistant](Agents/Inbox-Assistant/README.md) | Triages email, prepares for meetings, tracks follow-ups and drafts replies | v1 | Testing |
| [Inbox Recovery Assistant](Agents/Inbox-Recovery-Assistant/README.md) | Finds what still matters in a large email backlog, then helps clear the rest in checked batches | v1 | Draft |
| [Teams Chat Assistant](Agents/Teams-Chat-Assistant/README.md) | Triages Teams chats, catches me up, tracks commitments and drafts replies | v1 | Draft |
| [Meeting Assistant](Agents/Meeting-Assistant/README.md) | Prepares me for meetings, summarizes them, and drafts agendas and follow-up | v1 | Draft |
| [OneNote Assistant](Agents/OneNote-Assistant/README.md) | Finds answers across my notes, writes topic briefs, cleans up notes and finds loose ends | v1 | Draft |
| [Planner Assistant](Agents/Planner-Assistant/README.md) | Ranks tasks, checks plans, writes new tasks and drafts status updates from Planner exports | v1 | Draft |

## Structure

```text
copilot-agent-templates/
├── README.md
├── setup-guide-v1.md          Start here to set up your own copy
├── inbox-recovery-guide-v1.md How to work through a large email backlog
├── My-Information/            Everything you fill in
│   ├── my-details-v1.md       Worksheet for your role, organization and priorities
│   ├── Inbox-VIP-List/        People and domains you can't miss
│   ├── Delegation/            Who handles what
│   ├── Recurring-Meetings/    Meetings you prepare for
│   ├── Plans/                 Planner plans you want help with
│   ├── Note-Formats/          Page layouts for notes
│   └── Recovery-Log/          Your progress through an email backlog
├── Agents/                    One folder for each agent
│   └── Inbox-Assistant/
│       ├── README.md                 Settings and tests
│       ├── agent-instructions-v1.md  Paste into the Instructions box
│       ├── starter-prompts-v1.md     Suggested prompts to add in Copilot
│       └── CONTEXT-v1.md             Definitions of terms (optional)
└── Agent-Template/            Copy this to start a new agent
```

## Add an agent

1. Copy `Agent-Template` into `Agents` and rename it, such as `Agents/Meeting-Assistant`.
2. Fill in its `README.md` and `agent-instructions-v1.md`.
3. Move `Knowledge/example-v1.md` to its own folder in `My-Information` and adapt it, or delete it if the agent needs no file.
4. Add a row to the Agents table above.

## Shared files

All agents read the same delegation file in OneDrive. Inbox, Inbox Recovery, Teams Chat and Meeting Assistants also read the same VIP files. Each file is kept once, in `My-Information`. If you change the format of those files, check every agent.

## Versions

- File names carry a whole version number, such as `people-v1.md`, matching the Version line inside.
- For a meaningful change, rename the file to the next number and update the Version line and date. Do not keep the old file here: Git history has it.
- For a small edit, change only the date.
- When instructions change, paste them into Copilot again. The two do not sync.

## Keep real data out

Store only blank templates, sample entries and placeholders here. Keep your filled-in copy in your work OneDrive.
