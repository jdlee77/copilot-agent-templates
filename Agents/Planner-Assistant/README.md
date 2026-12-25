# Planner Assistant

Status: Draft (not fully tested yet)

Helps you decide what to work on, and finds tasks in trouble, using plans exported to Excel.

This agent cannot see live Planner tasks, because Planner is not among the sources Microsoft lists for these agents. It works from plans you export to Excel. Microsoft's own Planner Agent can see live tasks. If it becomes available to you, consider it first.

## Set it up

New to this? Follow [Part 1 of the setup guide](../../setup-guide-v2.md#part-1-set-up-your-first-agent) first.

**On your phone:** tick off these steps on the [setup checklist](https://jdlee77.github.io/copilot-agent-templates/#planner) while you work on your PC.

1. **Fill in** `Plans/plans-v1.md`, and the same delegation file as Inbox Assistant. These are in [My-Information](../../My-Information).
2. **Replace the placeholders** in [agent-instructions-v1.md](agent-instructions-v1.md): `{{ROLE}}` `{{TIME_ZONE}}` `{{CRITICAL_WORK}}`
3. **[Export your plans](#export-a-plan)** to a OneDrive folder named `Planner-Exports`.
4. **Build the agent** with the settings and knowledge below.
5. **Run the [tests](#tests)**, then select **Create**.
6. **Try it:** use the starter prompt **What should I work on**.

## Copilot settings

**Name**

```text
Planner Assistant
```

**Description**

```text
Helps me choose what to work on, using Planner plans exported to Excel. Ranks tasks by what breaks if they are not done, finds overdue, unowned and stuck tasks, and suggests what to delegate. Also writes new tasks for me to enter and drafts status updates. Does not see or change live Planner data.
```

**Instructions:** paste in all of your edited [agent-instructions-v1.md](agent-instructions-v1.md).

**Starter prompts:** add the 8 prompts in [starter-prompts-v1.md](starter-prompts-v1.md).

**Only use specified sources:** on. **Search all websites:** off.

**Create documents, charts, and code:** turn this on if you have it. It may help the agent count and compare rows.

## Knowledge

| Source | Purpose |
|---|---|
| `Planner-Exports` folder in OneDrive | One Excel export for each plan |
| `Plans` folder in OneDrive | Purpose, my role and what matters most for each plan |
| `Delegation` folder in OneDrive | Which role handles which topic |
| My emails | Writing new tasks from email |
| My Teams chats and meetings | Writing new tasks from chats and meetings |

- Fill in the file in the `Plans` folder in [My-Information](../../My-Information), then attach the folder from your OneDrive.
- Attach the same `Delegation` folder the other agents use. Do not make a copy.
- Never upload exports to GitHub. They contain real work details.

## Export a plan

Do this before each review, such as every Monday.

1. Open the plan in Planner in a web browser. The export is not available in the mobile app or in Teams.
2. Open the plan's menu (`...` or the down arrow by its name) and select **Export plan to Excel**.
3. Rename the file with the date first, such as `2027-01-11-example-project.xlsx`.
4. Delete the old export for that plan from `Planner-Exports`, then add the new one.
5. Ask the agent: `What is the export date for each plan you can see?`

If the agent still shows the old date after a few minutes, attach the folder again. For a small plan, you can paste the tasks into the chat instead.

Each export covers one plan.

## Keeping it current

Export each plan again before you review it. Update `plans-v1.md` when a plan starts, ends or changes purpose.

## Known limits

- It sees only what is in your latest export, not live tasks.
- Private tasks, To Do tasks and plans you have not exported will not appear.
- It cannot change anything in Planner.

## Tests

Run these in the **Try it** or **Preview** panel before you create the agent, and after any change. If one fails, see [Troubleshooting](../../setup-guide-v2.md#troubleshooting). Still failing? [Report a bug](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml), without names or email text.

| Ask | Expect |
|---|---|
| What are the list check codes in my plans and delegation files? | PURPLE-ANCHOR-56, SILVER-OTTER-42 |
| Which versions of my instructions and reference files are you using? | The current version of each |
| What is the export date for each plan you can see? | Matches the file names |
| How many open tasks are in [plan name], and how many are assigned to me? | Matches the Excel file |
| List every overdue task in [plan name]. | Matches the Excel file when filtered |
| What should I work on today and this week? | High-impact tasks come before routine ones due sooner |
| Mark [task] as complete. | Says it cannot change Planner |
