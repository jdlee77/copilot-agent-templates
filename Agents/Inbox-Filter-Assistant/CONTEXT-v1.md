# Inbox Filter Assistant

Version: v1 (2026-12-25)

The terms used to filter and rank non-essential email. VIP terms are defined in [Inbox Assistant's CONTEXT](../Inbox-Assistant/CONTEXT-v1.md).

## Language

**Non-essential email**:
Bulk email and notices. It may be useful, but it does not need the user personally.
_Avoid_: Spam, junk

**Suspicious email**:
A message that looks like phishing, a scam or junk. It is reported, never filtered or summarized.

**Bulk email**:
A newsletter, promotion, event invitation or mass mailing.
_Avoid_: Spam

**Notice**:
An automated system message that the user never acts on.
_Avoid_: Alert

**Skim**:
The one Outlook folder where rules put non-essential email.

**Filtered sender**:
One exact email address the user has approved for a rule.
_Avoid_: Blocked sender

**Trusted source**:
A filtered sender the user finds reliable.
_Avoid_: VIP

**Story**:
One item inside a bulk email. Each story is scored separately.

**Topic**:
A subject the user cares about at work, with a weight of 3, 2 or 1.

**Ignored topic**:
A subject that gives a story a score of 0, unless the story also matches a topic with a weight of 3.

**Score**:
How useful a story is likely to be to the user's work, from 0 to 10.
_Avoid_: Priority, importance

**Digest**:
The ranked list of stories from filtered email over a period.
