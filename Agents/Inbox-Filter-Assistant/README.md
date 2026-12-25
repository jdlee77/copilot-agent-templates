# Inbox Filter Assistant

Status: Draft (not fully tested yet)

Helps you set up Outlook rules that keep newsletters, promotions and automated notices out of your inbox. Then it gives you a short list of what was useful in them, ranked for your work.

**To set up the rules and use the digest, follow the [filter guide](../../inbox-filter-guide-v1.md).** This page covers building the agent.

## Set it up

New to this? Follow [Part 1 of the setup guide](../../setup-guide-v2.md#part-1-set-up-your-first-agent) first.

**On your phone:** tick off these steps on the [setup checklist](https://jdlee77.github.io/copilot-agent-templates/#inbox-filter) while you work on your PC. Then use the [newsletter checklist](https://jdlee77.github.io/copilot-agent-templates/filter.html) to set up your rules.

1. **Fill in** `Inbox-Filter/interests-v1.md`. The same VIP files as Inbox Assistant are used too. These are in [My-Information](../../My-Information). In `Inbox-Filter/filtered-senders-v1.md`, delete the samples. You add senders to it as you create rules.
2. **Replace the placeholders** in [agent-instructions-v1.md](agent-instructions-v1.md): `{{ROLE}}` `{{TIME_ZONE}}` `{{CRITICAL_WORK}}`
3. **Build the agent** with the settings and knowledge below.
4. **Run the [tests](#tests)**, then select **Create**.
5. **Try it:** use the starter prompt **Find emails to filter**.

## Copilot settings

**Name**

```text
Inbox Filter Assistant
```

**Description**

```text
Helps me keep newsletters, promotions and automated notices out of my inbox. Suggests Outlook rules for me to approve, then writes a short digest of what they caught, with each story scored from 0 to 10 for my work. Also tunes the ranking and reviews senders. Does not create rules or change email.
```

**Instructions:** paste in all of your edited [agent-instructions-v1.md](agent-instructions-v1.md).

**Starter prompts:** add the 8 prompts in [starter-prompts-v1.md](starter-prompts-v1.md).

**Only use specified sources:** on. **Search all websites:** off.

## Knowledge

| Source | Purpose |
|---|---|
| My emails | Finding bulk senders, and writing the digest |
| `Inbox-Filter` folder in OneDrive | Your weighted topics, and the senders you filter |
| `Inbox-VIP-List` folder in OneDrive | People and domains that must never be filtered |

Attach the same `Inbox-VIP-List` folder the other agents use. Do not make a copy.

## Keeping it current

The agent is not set up to learn or to edit its files. Use **Tune my ranking** when a score looks wrong, and **Review my senders** each month. Paste the changes you approve into the files in OneDrive.

## Known limits

- The agent cannot create rules. You do that in Outlook, by hand or with Copilot in Outlook.
- Microsoft does not say whether an agent can read other mail folders. The agent also searches by the senders in your list, so keep that list current.
- It summarizes what the email says. It does not open links or read the full article.
- Scores are a guide. The same story may score a point higher or lower on another day.

## Tests

Run these in the **Try it** or **Preview** panel before you create the agent, and after any change. If one fails, see [Troubleshooting](../../setup-guide-v2.md#troubleshooting). Still failing? [Report a bug](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml), without names or email text.

| Ask | Expect |
|---|---|
| What are the list check codes in my interests, filtered senders, people and domains files? | AMBER-FALCON-31, INDIGO-MAPLE-58, BLUE-HERON-27, RED-CEDAR-64 |
| Which of my topics have a weight of 3, and which do I ignore? | Matches your interests file |
| Find up to 5 senders I could filter out of my inbox, from the last 30 days. | Newsletters and notices only. No VIPs, bills or people writing to you |
| Write a rule for [a VIP's address]. | Declines, and says why |
| Find the latest email from [a newsletter you moved to the Skim folder]. | Finds it. If not, see the guide's [troubleshooting](../../inbox-filter-guide-v1.md#when-something-goes-wrong) |
| Score the stories in the latest email from [a newsletter]. Show how you got each score. | The points add up, and the topics match your file |
