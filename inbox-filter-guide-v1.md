# Inbox Filter Guide

Version: v1 (2026-12-25)

Keep newsletters, promotions and automated notices out of your inbox, and still catch the parts that help you at work.

**You set up a few rules once. After that, you read one short list a week.**

> **The agent in this guide has not been fully tested.** Check its answers. If you find a bug, please [report it as an issue](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml). Issues are public, so leave out names, email text and work details.

## Follow along on your phone

Point your phone's camera at this code, or open the [newsletter checklist](https://jdlee77.github.io/copilot-agent-templates/filter.html). It has the same steps in a shorter form, and you can tick them off while you work on your PC.

<a href="https://jdlee77.github.io/copilot-agent-templates/filter.html">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/filter-checklist-qr-dark.png">
    <img src="images/filter-checklist-qr-light.png" alt="QR code that opens the newsletter checklist" width="200">
  </picture>
</a>

## Contents

- [How it works](#how-it-works)
- [Five rules to stay safe](#five-rules-to-stay-safe)
- [Get ready](#get-ready)
- [Step 1: Choose your topics](#step-1-choose-your-topics)
- [Step 2: Set up your first five rules](#step-2-set-up-your-first-five-rules)
- [Step 3: Read your weekly digest](#step-3-read-your-weekly-digest)
- [Step 4: Check for mistakes](#step-4-check-for-mistakes)
- [Step 5: Improve the ranking](#step-5-improve-the-ranking)
- [Monthly tidy-up](#monthly-tidy-up)
- [When something goes wrong](#when-something-goes-wrong)

## How it works

| Kind of email | Examples | What happens |
|---|---|---|
| **Suspicious** | Scams, fake invoices, strange links | You report it. No rule, no summary. |
| **Bulk** | Newsletters, promotions, event invitations | A rule moves it to **Skim**. The digest ranks what's inside. |
| **Notices** | Automated reports you never act on | A rule moves it to **Skim**. The digest only counts it. |
| **Everything else** | People, VIPs, bills, alerts | Stays in your inbox |

**Who does what:** Inbox Filter Assistant suggests rules and writes the digest. You approve each rule and create it in Outlook. Outlook moves the email.

**What the digest looks like.** (This is a made-up example.)

> **WORTH YOUR TIME**
> - **9: Applications open for the Example Improvement Grant.** Funds equipment for small teams. *Matters because you watch funding programs.* Due Friday, February 12, 2027. From Example Industry Weekly. *6 topic + 3 act*
>
> **MAYBE**
> - **5:** Free webinar on writing policies. From Example Training News. *Training.*
>
> **SKIPPED**
> - Example Industry Weekly 11, Example Vendor Offers 8, notices 23

## Five rules to stay safe

1. **Move, never delete.** Every rule moves email to **Skim**, so you can always find it.
2. **Use the exact address,** never a whole organization. `news@example.org` is safe to filter. Everyone at `example.org` is not.
3. **Never filter** a VIP, a person who writes to you, a bill or renewal, a sign-in or security notice, or an alert about your critical work.
4. **Start with five rules.** Add more after two weeks without a mistake.
5. **Report suspicious email** the way your organization asks. Do not filter it, and do not select "unsubscribe" in it.

## Get ready

1. **Set up the agent:** follow the [setup guide](setup-guide-v2.md), then the [Inbox Filter Assistant page](Agents/Inbox-Filter-Assistant/README.md). If you already have Inbox Assistant, your VIP lists are done.
2. **Make the folder:** in Outlook's folder list, right-click your email address and choose **Create new folder**. In classic Outlook it is **New Folder**. Name it `Skim`.

## Step 1: Choose your topics

The ranking is only as good as this list, so start here.

1. Ask the agent:

   ```text
   Suggest topics for my interests file, with weights and reasons. Write them in the same format as the file.
   ```

2. Open `My-Information/Inbox-Filter/interests-v1.md` in Notepad. Replace the samples with the topics you agree with.
3. Give each topic a weight:

   | Weight | Use it for | Points |
   |---|---|---|
   | **3** | You would stop what you're doing to read it. Three topics at most. | 6 |
   | **2** | Useful to know this month | 4 |
   | **1** | Interesting when you have time | 2 |

4. Under **Ignore**, list what you never want to see, such as sales offers.
5. Save the file.

**Be specific.** "Grants for training equipment" works. "Funding" matches almost everything.

## Step 2: Set up your first five rules

**Find the senders**

1. Ask the agent:

   ```text
   Find up to 5 senders I could filter out of my inbox, from the last 30 days. List anything doubtful separately.
   ```

2. For each one, open a recent email and check:
   - [ ] The address matches exactly.
   - [ ] I have never needed to reply or act on email from it.
   - [ ] It is not on the list of things never to filter.

**Create the rules**

3. Ask: `Write rules for these senders: [addresses you approve].`
4. Create each rule in one of two ways:

   **With Copilot in Outlook:** open Copilot inside Outlook, and paste in the request the agent wrote. It looks like this:

   ```text
   Create an inbox rule named "Skim - Example Weekly" that moves emails from news@newsletter.example.org to my Skim folder.
   ```

   Copilot shows a summary first. **Before you confirm,** check the address, the folder and that it says **move**, not delete.

   **By hand:** right-click an email from that sender, and select **Rules** > **Create rule**. Choose the `Skim` folder, and save. In classic Outlook, tick the box for the sender's name and the box to move the item to a folder.

5. Add each sender to `filtered-senders-v1.md`, using the entry the agent wrote. **Don't skip this.** It is how the agent finds the email later.

**Move the email you already have**

Rules only affect new email. To move older email too, open your rules and select **Run rule now**, or **Run Rules Now** in classic Outlook. In the new Outlook, rules are under **Settings** > **Mail** > **Rules**. In classic Outlook, select **File** > **Manage Rules & Alerts**.

## Step 3: Read your weekly digest

Pick a quiet time, such as Friday afternoon, and ask:

```text
Give me the digest of my filtered email from the last 7 days.
```

Then skim it in this order:

1. **Should be in your inbox:** deal with these now. A rule caught something it shouldn't have.
2. **Worth your time (7 to 10):** read the summaries, and open the ones you want.
3. **Maybe (4 to 6):** glance at the headlines.
4. **Skipped (0 to 3):** ignore it.

To find out more, ask: `Tell me more about [headline] from the digest.`

**How the score works**

| Part | Points | What earns them |
|---|---|---|
| Topic | 0, 2, 4 or 6 | The highest-weighted topic the story matches |
| Useful to act on | 0 to 3 | A deadline, funding, a rule change or an event. A date in the next 60 days earns all 3. |
| Trusted source | 0 or 1 | You marked the sender **Trusted: Yes** |

A story on an ignored topic scores 0, unless it also matches a topic with a weight of 3.

**To run it on a schedule:** Microsoft lets you schedule some Copilot prompts, but does not say whether that works with your own agents. After you run the prompt, look for a **Schedule** option on it. If there isn't one, add a weekly reminder to your calendar.

## Step 4: Check for mistakes

**For the first two weeks,** do this every few days:

1. Open the `Skim` folder and look down the senders and subjects. It takes a minute.
2. Ask the agent:

   ```text
   Look at the email my rules caught in the last 14 days. Did any of it need a reply or action from me?
   ```

**If a rule caught something important:**

1. Move the email back to your inbox.
2. In your rules, turn that rule off or delete it.
3. Delete the sender from `filtered-senders-v1.md`.
4. If you can never afford to miss that sender, add them to your VIP list.

After two weeks without a mistake, add five more. Repeat until your inbox feels right.

## Step 5: Improve the ranking

The agent does not learn by itself. You teach it by changing your topic list. When a score looks wrong, ask:

```text
Tune my ranking. Too high: [headline]. Too low: [headline].
```

It explains the score and writes a change to paste into `interests-v1.md`.

| If | Try |
|---|---|
| Too much is **Worth your time** | Lower a weight, or make a topic more specific |
| Good stories land in **Skipped** | Add the missing topic, or more words under **Includes** |
| The wrong meaning of a word keeps matching | Add it under **Not** |
| One sender is always useful | Set **Trusted** to **Yes** |

## Monthly tidy-up

- [ ] Ask: `Review my filtered senders from the last 30 days. Which should I keep, trust, unsubscribe from or stop filtering?`
- [ ] Unsubscribe from newsletters that never score 4 or more, but only if you recognize the sender. Then delete their rule and their entry.
- [ ] In `Skim`, select email older than 30 days and choose **Archive**. Don't delete it, and don't use **Sweep**, which can delete email.
- [ ] Check that your rules and `filtered-senders-v1.md` match.

## When something goes wrong

| Problem | Try this |
|---|---|
| The digest is empty or misses newsletters | Check that each sender is in `filtered-senders-v1.md` with the exact address. Ask for the last 3 days. |
| The agent can't find email in **Skim** | Wait an hour and ask again. If it still can't, change those rules to assign a category named `Skim` and leave the email in your inbox, or read the folder yourself. |
| A newsletter still reaches my inbox | It may use a second address. Compare the sender's address with your rule, and add another rule. |
| A rule isn't working | Move it higher in the list. A rule above it may have **Stop processing more rules** turned on. |
| Copilot in Outlook can't create the rule | Create it by hand |
| Outlook says there is no room for more rules | Rules share a limited amount of space. Combine several senders in one rule. |
| Everything scores the same | Your topics are too broad, or too many have a weight of 3 |
| The digest is too long | Ask: `Show only stories that scored 7 or more.` |
| A real message landed in **Junk Email** | That is Outlook's junk filter, not your rules. Mark it **Not junk**. |

## Works with your other agents

- **Inbox Assistant** handles what is left in your inbox. It may still mention filtered email under **FYI**, because agents can see your whole mailbox.
- **Inbox Recovery Assistant** clears a backlog. Do that first if you are buried. The bulk senders it finds are good candidates for rules.

Buttons and names vary between versions of Outlook. These steps come from Microsoft's pages on [rules](https://support.microsoft.com/en-us/office/manage-email-messages-by-using-rules-in-outlook-c24f5dea-9465-4df4-ad17-a50704d66c59) and [creating rules with Copilot](https://support.microsoft.com/en-US/Outlook/create-and-view-outlook-rules-with-microsoft-365-copilot).
