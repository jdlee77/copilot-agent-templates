# No License? Start Here

Use Copilot to sort your email **without** a Microsoft 365 Copilot license. You fill in one file, once. After that, you attach it to Copilot Chat and paste your inbox.

> **This has not been fully tested.** Check the answers against your inbox. If you find a bug, please [report it as an issue](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml). Issues are public, so leave out names, email text and work details.

## Set it up once

1. Open [my-copilot-file-v1.md](my-copilot-file-v1.md). Select the **download** button (an arrow pointing down) at the top right of the file.
2. Move it to a folder in your **work OneDrive**, such as `Copilot`.
3. Open it in **Notepad**. In **Part 1**, replace the text in [brackets] with your details. Delete any line you don't need. Don't change Part 2.
4. Save it.

**Keep your filled-in file at work.** It has real names in it, so never upload it to this website.

## Use it each day

1. **Open** [Copilot Chat](https://m365.cloud.microsoft/chat) with your **work** account, and start a new chat. **No green shield at the top? Stop, and don't attach or paste anything.**
2. **Attach your file.** Select **+** in the message box and choose it, or drag it in from File Explorer.
3. **Type one of these.** Don't press Enter yet.

   ```text
   Follow Part 2 of my attached file. Do a DAILY BRIEF. My inbox:
   ```

   ```text
   Follow Part 2 of my attached file. Do a TRIAGE. My inbox:
   ```

4. **Copy your inbox list** in classic Outlook. Click the newest email, hold **Shift**, click the oldest one you want, and press **Ctrl+C**. Take up to 50 for a brief, or 25 for a triage. Leave out anything sensitive: hold **Ctrl** and click it first.
5. **Paste it** after "My inbox:", and send.
6. **Check the first line.** If the count, first email or last email is wrong, try again with fewer.
7. **Read the original email** before you act on anything.

**DAILY BRIEF** shows what needs you today. **TRIAGE** gives every email a decision, so you can clear your inbox.

**Using new Outlook or a web browser?** Copying the list may not work. Open the 5 to 10 emails that matter, and copy their text instead.

## Do I have to attach it every time?

**Once for each new chat.** Copilot can't open files on your PC by itself. In the same chat, you can paste more email without attaching the file again.

| To save time | Do this |
|---|---|
| Find the file quickly | In the message box, type `/` and the start of the file name. Microsoft says this finds files you have access to, but it may not work without a license. |
| Skip the file | Open it in Notepad, press **Ctrl+A** and **Ctrl+C**, and paste it into the message instead |

## If something goes wrong

| Problem | Try this |
|---|---|
| It won't accept the file | Change the file ending from `.md` to `.txt`. If that fails, paste the text in instead. |
| It describes the file instead of sorting my email | Send: `Do not summarize the file. Follow its Part 2 instructions, using the email I pasted.` |
| It ignores my details | Check that you attached your filled-in copy, not the blank one |
| It says some lines still have brackets | Fill them in, or delete them |

More fixes are in the [daily brief guide](daily-brief-guide-v1.md#when-something-goes-wrong).

## Prefer to paste a prompt?

These do the same jobs without a file. Use them if your organization blocks attachments.

| Page | What it is |
|---|---|
| [Daily brief quick start](daily-brief-quick-start-v1.md) | A short prompt, on one page |
| [Daily brief guide](daily-brief-guide-v1.md) | The full prompt, with every step explained and a practice inbox |
| [Inbox triage prompt](inbox-triage-prompt-v1.md) | A decision for every email, with follow-up prompts and a practice inbox |
