# Inbox Recovery Guide

Version: v1 (2026-12-25)

For anyone who has been away from email, or is buried in it.

**You do not have to read every email.** You need to find the ones that still matter, and safely put the rest away. This guide takes you through that in short sessions. You can stop after any step without losing your place.

**Feeling overwhelmed? Do only [The first hour](#the-first-hour).** It gives you a working inbox today. The rest can wait until tomorrow.

**Never used GitHub?** You don't need an account. You can follow the first hour by reading this page. When you want the agent, the [setup guide](setup-guide-v2.md) shows you how to download the files.

> **The agent in this guide has not been fully tested.** Check its answers. If you find a bug, please [report it as an issue](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml). Issues are public, so leave out names, email text and work details.

## Follow along on your phone

Point your phone's camera at this code, or open the [buried inbox checklist](https://jdlee77.github.io/copilot-agent-templates/recovery.html). It has the same steps in a shorter form, and you can tick them off while you work on your PC.

<a href="https://jdlee77.github.io/copilot-agent-templates/recovery.html">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/recovery-checklist-qr-dark.png">
    <img src="images/recovery-checklist-qr-light.png" alt="QR code that opens the buried inbox checklist" width="200">
  </picture>
</a>

## Contents

- [How it works](#how-it-works)
- [Five rules](#five-rules)
- [Get ready](#get-ready)
- [The first hour](#the-first-hour)
- [Stage 2: Rescue what matters](#stage-2-rescue-what-matters)
- [Stage 3: Clear the bulk email](#stage-3-clear-the-bulk-email)
- [Stage 4: Clear the rest in batches](#stage-4-clear-the-rest-in-batches)
- [Deciding what to do with an email](#deciding-what-to-do-with-an-email)
- [Late replies you can copy](#late-replies-you-can-copy)
- [A daily plan](#a-daily-plan)
- [When you get stuck](#when-you-get-stuck)
- [Finishing](#finishing)
- [Outlook quick reference](#outlook-quick-reference)

## How it works

| Stage | What you do | Result |
|---|---|---|
| 1. Protect today | Move the backlog out of your inbox | New email stops getting buried |
| 2. Rescue | Search the whole backlog for what may still matter | The riskiest emails are found first |
| 3. Clear bulk email | Archive newsletters and notices by sender | The pile shrinks quickly |
| 4. Clear the rest | Check one batch of dates at a time, newest first | Everything is checked, then archived |

**You are finished when** every batch has been checked and archived, and each email that still matters has a next step. An empty inbox is not the goal.

**Who does what:** Inbox Recovery Assistant reads, sorts and drafts. You decide, send, flag and archive.

## Five rules

1. **Archive. Never delete.** Archived email can still be searched if you missed something, and deleting may break your organization's records rules.
2. **Check twice before you archive.** Use the agent, then your own Outlook searches. Each catches things the other misses.
3. **Do not use Sweep.** In Outlook, Sweep can delete email from a sender, including future email.
4. **Old does not mean unimportant.** Someone may still be waiting.
5. **Stop when the session ends.** Aim for 30 minutes. Tired people archive the wrong things.

## Get ready

Allow about an hour, once. If you can't face this today, do steps 1 to 3 of [The first hour](#the-first-hour) now and come back to this.

1. Follow the [setup guide](setup-guide-v2.md) for **Inbox Assistant**. It handles new email while you work on the backlog.
2. Add these to your VIP and delegation files: your leadership, your closest partners, and anyone whose email you would worry about missing.
3. Create **[Inbox Recovery Assistant](Agents/Inbox-Recovery-Assistant/README.md)** and run its tests. You will need two dates:
   - **Backlog start date:** the first day you stopped keeping up. If unsure, choose an earlier date.
   - **Return date:** the day you start handling new email again. This is usually today.
4. Open `My-Information/Recovery-Log/recovery-log-v1.md` and fill in both dates.
5. Ask your IT or records staff two questions:
   - Is email deleted or moved automatically after a certain time? If so, **work on the emails closest to that limit first**.
   - Do I have a separate online archive, or shared mailboxes, that I should check too?

**If you have been told to preserve records** for a legal case, audit or records request, ask that office before you move anything.

## The first hour

### Step 1: Make a folder (5 minutes)

In Outlook's folder list, right-click your email address and choose **Create new folder**. In classic Outlook it is **New Folder**. Name it `Backlog`.

### Step 2: Test the folder (10 minutes)

Microsoft does not say whether an agent can read subfolders, so find out first.

1. Choose three emails you recognize: one old, one from the middle and one recent.
2. Move them into `Backlog` and wait a few minutes.
3. Ask the agent: `Find these three emails: [subject 1], [subject 2], [subject 3]. Tell me which folder each is in.`

| Result | What to do |
|---|---|
| It finds all three | Continue to step 3 |
| It misses some | Wait an hour and ask again. If it still misses them, move the emails back and leave the backlog in your inbox. Skip step 3, and use your inbox wherever this guide says `Backlog`. |
| You have not set up the agent | Continue to step 3. You can move the emails back later if you need to. |

Write the result in your log.

### Step 3: Move the backlog (15 minutes)

1. Open your inbox and sort it by date, newest first. If you have **Focused** and **Other** tabs, do these steps in both.
2. Select the newest email that arrived **before** your return date.
3. Scroll down a few hundred emails, hold **Shift**, and select the last one. Everything between is now selected.
4. Choose **Move to**, or **Move** in classic Outlook, then `Backlog`.
5. Repeat until only new email is left.

Nothing has been lost or archived. It is all in one place, waiting for you.

### Step 4: Rescue the most urgent (20 minutes)

1. Send the agent these prompts, one at a time:

   ```text
   Rescue pass: VIP.
   ```

   ```text
   Rescue pass: Deadlines.
   ```

2. Open each email it lists under CHECK FIRST or SIGNIFICANT. Read the email itself, not only the summary.
3. **Flag** any that need action. Don't try to answer them all now.
4. Reply to at most three: the ones where another day would do harm.

Without the agent, search `Backlog` for `from:` and the name of each of your most important senders.

### Step 5: Ask people to help (10 minutes)

The people waiting on you know what is urgent. Send this to your manager, your team and your closest partners:

```text
I'm catching up on email I received before [return date]. If you are
still waiting on something time-sensitive from me, please send it again
with "Still needed" in the subject line. I'm working through the rest.
```

**You can stop here.** Your inbox works again, and the most urgent emails are flagged.

## Stage 2: Rescue what matters

Do this over the next two or three sessions, before you archive anything. There are seven rescue passes. You have started two of them.

For each pass:

1. Send the agent the prompt.
2. Read what it says it covered. If it did not reach the whole backlog, ask for the rest: `Continue this pass for [first date] to [last date].`
3. Select the `Backlog` folder in Outlook and run the matching searches below. Look for anything the agent did not list.
4. Flag what needs action, then mark the pass in your log.

| Pass | Prompt | Outlook searches |
|---|---|---|
| VIP | `Rescue pass: VIP.` | `from:` and each VIP's name or email address |
| Unanswered | `Rescue pass: Unanswered.` | `"can you" OR "could you" OR "please advise" OR "let me know"` |
| Deadlines | `Rescue pass: Deadlines.` | `deadline OR "due by" OR "respond by" OR "no later than" OR expires` |
| Obligations | `Rescue pass: Obligations.` | `invoice OR contract OR grant OR signature`<br>`audit OR subpoena OR "records request" OR "legal hold"` |
| People | `Rescue pass: People.` | `confidential OR complaint OR resignation OR retirement`<br>`"family emergency" OR condolences OR congratulations` |
| Pressure | `Rescue pass: Pressure.` | `"following up" OR "second request" OR "any update" OR reminder`<br>`urgent OR escalate OR overdue OR "final notice"` |
| Critical work | `Rescue pass: Critical work.` | Names of your key systems, services and projects, joined with `OR` |

Type `OR` in capitals. If a search with `OR` does not work in your Outlook, search for one word or phrase at a time.

**Then check four places people forget:**

- **Junk Email:** real messages may have been filtered. Do not open anything suspicious.
- **Emails you already flagged:** search `hasflag:true`.
- **Your calendar:** look for invitations you never answered and meetings coming up.
- **Teams chats:** look for messages that say "see my email".

**If the agent lists something under CHECK FIRST,** do not click links, open attachments or reply. Contact the person another way, or report it as your organization asks. A long backlog often includes old scams that look urgent.

## Stage 3: Clear the bulk email

This is the quickest way to shrink the pile.

1. Ask the agent:

   ```text
   List the bulk senders in my backlog, with approximate counts and an example subject for each.
   ```

2. Go through the list. Approve a sender only if you can say yes to all three:
   - [ ] It is a newsletter, automated notice or mass mailing.
   - [ ] Nothing from this sender ever needs a reply or an action.
   - [ ] It is not a bill, a renewal, a system alert or an account notice.
3. For each approved sender, select the `Backlog` folder and search `from:` and the address.
4. Look down the subject lines. If one looks different from the rest, open it.
5. Select them all and choose **Archive**. Do not use Sweep or Delete.
6. Unsubscribe from anything you no longer want, but only if you recognize the sender.
7. Record the number of senders and emails in your log.

## Stage 4: Clear the rest in batches

Work from the newest email to the oldest, because recent emails are more likely to need action.

### Find your batch size

1. Start with the most recent week in `Backlog`.
2. Ask the agent: `Batch check: [first date] to [last date].`
3. In Outlook, sort `Backlog` by date and select that week: click the first email, hold **Shift**, and click the last. Compare the number selected with the agent's count.

| The agent's count | What to do |
|---|---|
| Within a few of Outlook's | Keep this batch size |
| Clearly higher | It may be counting sent or archived email. Ask it to leave those out. |
| Clearly lower | Try one day, then half a day |
| Still lower at half a day | Use Outlook as your main check. Look at every sender and subject yourself. |

If Outlook does not show a number, or it counts conversations and not emails, pick five emails from across the week and ask the agent to find each one.

### Clear one batch

Copy this checklist for each batch:

- [ ] **Agent check:** `Batch check: [first date] to [last date].`
- [ ] **Counts compared:** close enough to trust.
- [ ] **Second look:** `Second look: [first date] to [last date].`
- [ ] **Outlook check:** look down the senders and subjects yourself. Open anything from a real person that the agent did not mention.
- [ ] **Search check:** in `Backlog`, search `urgent OR deadline OR "following up" OR "please advise"` and look at results from these dates.
- [ ] **Sorted:** flag each significant email, or deal with it now if it takes under two minutes.
- [ ] **Archived:** select everything in the batch that is **not flagged**, and choose **Archive**.
- [ ] **Logged:** dates, both counts, both checks and the archive date.

Flagged emails stay in `Backlog`, so by the end that folder holds only what needs action.

### Go faster safely

If three batches in a row have nothing significant, double the batch size. Keep doing both checks. Go back to the smaller size as soon as something significant appears, or when the counts stop matching.

### If you use Copilot in Outlook

Copilot inside Outlook is separate from this agent, and may be able to archive or move email for you. After a batch has passed both checks, you could ask it: `Archive all emails from [sender] in my Backlog folder.`

Microsoft says it shows a confirmation card when an action affects more than five emails. **Read the card before you confirm.** Smaller actions happen straight away. Never ask it to delete.

## Deciding what to do with an email

| Status | What to do |
|---|---|
| **Still open** | Do it now if it takes under two minutes. Otherwise flag it with a date, or pass it on. |
| **Overdue but fixable** | Reply today, even if only to say when you will finish it. Ask whether they still need it. |
| **Probably resolved** | Check the agent's evidence. If it holds up, archive it. If not, treat it as still open. |
| **Too late, but acknowledge** | Send a short reply, then archive it. |

**Tell your manager early** about a missed legal, audit, funding or records deadline. Do that before you reply to the sender.

**To pass something on,** say what is needed, by when, and whether you have already replied. Then flag it so you can follow up.

## Late replies you can copy

Keep it short. One apology is enough, and you do not need to explain why you were away.

**Still working on it**

```text
Thank you for your patience, and I'm sorry for the late reply. I have
your request about [topic] and will [next step] by [date]. If you need
something sooner, please let me know.
```

**Not sure it is still needed**

```text
I'm sorry for the late reply. I'm catching up on email and found your
message about [topic]. Do you still need this from me, or has it been
taken care of?
```

**Passing it on**

```text
I'm sorry for the delay on this. [Name], copied here, can help with
[topic]. [Name], they need [what is needed] by [date].
```

**Too late to act**

```text
I'm sorry I missed this in time. Thank you for thinking of me for
[topic]. Please keep me in mind for the next one.
```

**Personal news**

```text
I just saw your message, and I'm sorry I didn't reply sooner. [One
sincere sentence.] I'd like to catch up when you have time.
```

For a reply that fits the thread, ask the agent: `Draft a delay reply to [sender] about [subject].` Read the whole thread before you send it.

## A daily plan

| When | Time | What to do |
|---|---|---|
| Start of the day | 15 minutes | Triage **new** email with Inbox Assistant |
| Your best hour | 30 minutes | One rescue pass, or one or two batches |
| After lunch | 15 minutes | Reply to flagged emails, oldest promise first |
| End of the day | 5 minutes | Update your log and check new email once more |

- **New email always comes first.** Otherwise you build a second backlog.
- If you miss a day, start again with today's email. Do not try to double up.
- Not sure where you were? Paste your log and ask: `Here is my recovery log. What should I do next?`

## When you get stuck

| Problem | Try this |
|---|---|
| I can't make myself start | Set a timer for 10 minutes and archive one bulk sender |
| Too many emails are flagged | Ask: `Of the significant items, which 5 would cause the most harm if I waited another week?` Do those first. |
| The agent finds very little | Use shorter dates, check your VIP files can be read, and rely on Outlook searches |
| The agent gives different answers each time | Expected with large ranges. Use smaller batches, and always run the Outlook check. |
| It lists emails I already handled | Ask: `What happened with [subject] from [sender]?` |
| A search returns too many results | Outlook shows only the first 1,000. Search one sender or one day at a time. |
| I archived something by mistake | Open the **Archive** folder, select it, and choose **Move to** |
| My mailbox is full | Archiving does not free up space. Ask IT for help before you delete anything. |
| It is still too much | Ask for help. A colleague may be able to tell you which topics are already settled. |

## Finishing

You have recovered when:

- [ ] All seven rescue passes are marked in your log.
- [ ] Every date from your start date to your return date is in an archived batch, with no gaps.
- [ ] `Backlog` holds only flagged emails, and each one has a date or an owner.
- [ ] Junk Email, shared mailboxes and any online archive have been checked.

Then:

1. Paste your log and ask the agent to look for gaps: `Here is my recovery log. What should I do next?`
2. Move the remaining flagged emails to your inbox, and archive anything that is finished.
3. Look at what you found. Add people you nearly missed to your VIP files, and topics you passed on to your delegation file.
4. Use only **Inbox Assistant** from now on. Delete Inbox Recovery Assistant, or keep it for next time and change the two dates.
5. Before your next absence, set an automatic reply that names someone who can help.

## Outlook quick reference

Select the `Backlog` folder before you search. Check that the search covers that folder and not your whole mailbox.

| To find | Type |
|---|---|
| Email from a person | `from:"Alex Example"` |
| Email from an address | `from:alex.example@example.org` |
| Email from one day | `received:1/15/2026` |
| Unread email | `read:no` |
| Flagged email | `hasflag:true` |
| Email with attachments | `hasattachment:yes` |
| Words in the subject | `subject:"budget request"` |
| Either of two words | `urgent OR overdue` |

For a range of dates, sort the folder by date and scroll.

| To do this | Do this |
|---|---|
| Select a range | Select the first email, hold **Shift**, select the last |
| Select several separate emails | Hold **Ctrl** and select each one |
| Archive | Select the emails, then **Archive** |
| Move | Select the emails, then **Move to**, or **Move** in classic Outlook |

Buttons and names vary between versions of Outlook. These steps come from Microsoft's pages on [searching](https://support.microsoft.com/en-us/office/learn-to-narrow-your-search-criteria-for-better-searches-in-outlook-d824d1e9-a255-4c8a-8553-276fb895a8da), [archiving](https://support.microsoft.com/en-gb/outlook/mail/archive-in-outlook-for-windows), [moving email](https://support.microsoft.com/en-gb/outlook/mail/move-or-copy-an-item-to-another-folder-in-outlook), [Sweep](https://support.microsoft.com/outlook/organize-your-inbox-with-archive-sweep-and-other-tools-in-outlook-on-the-web) and [Copilot in Outlook](https://support.microsoft.com/en-us/outlook/triage-email-with-microsoft-365-copilot-in-outlook).
