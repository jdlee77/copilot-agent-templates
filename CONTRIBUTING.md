# Contributing

For people who change this project. To use the agents, follow the [setup guide](setup-guide-v2.md).

## Keep real data out

This project is public. Use only blank templates, placeholders and made-up entries at `example.org`. Never add real names, email addresses, organizations or message text, including in issues and pull requests. Do not fill in a fork, because it is public too.

## Agent folders

| File | Purpose |
|---|---|
| `README.md` | Settings to copy, sources, limits and tests |
| `agent-instructions-v1.md` | Pasted into **Instructions**. 8,000 characters at most, after the placeholders are filled in. |
| `starter-prompts-v1.md` | Suggested prompts |
| `CONTEXT-v1.md` | Definitions of the terms the agent uses |

## Add an agent

1. Copy `Agent-Template` into `Agents` and rename it, such as `Agents/Example-Assistant`.
2. Fill in its `README.md` and `agent-instructions-v1.md`. Agent names can be up to 30 characters, and descriptions up to 1,000.
3. Move `Knowledge/example-v1.md` to its own folder in `My-Information` and adapt it, or delete it if the agent needs no file. Give each new list its own check code.
4. Add the agent to the table in the main `README.md`, to each table in Part 2 of the setup guide, and to section 4 of `my-details-v2.md`.

## Shared files

All agents except Inbox Filter Assistant read the same delegation file. Inbox, Inbox Recovery, Inbox Filter, Teams Chat and Meeting Assistants read the same VIP files. Each file is kept once, in `My-Information`. If you change the format of one, check every agent that reads it.

## Header picture

The README shows `images/header.png`. To change it, edit `images/header.svg`, then export it as a PNG at 2560 by 920 pixels.

## Phone checklist

The `docs` folder is the phone checklist website, published with GitHub Pages. It repeats the steps in the setup guide in a shorter form, so **when you change one, change the other**. Keep each checkbox's `id` the same when you edit its text, or people lose their saved tick. The setup guide has two QR codes, one for each theme, that end in `?theme=dark` or `?theme=light`. The page must not load anything from other sites or collect any information.

## Versions

- File names carry a whole version number, such as `people-v1.md`, matching the Version line inside. `README.md` and `CONTRIBUTING.md` have none.
- For a meaningful change, rename the file to the next number, and update the Version line, the date and any links to it. Do not keep the old file: Git history has it.
- For a small edit, change only the date.

## Status

| Status | Meaning |
|---|---|
| Draft | Written, but not tested in Copilot |
| Testing | Someone is running its tests and trying it on real work |
| In use | Passed its tests and used regularly |
| Retired | No longer kept up to date |
