# Inbox Assistant

Version: v1 (2026-12-24)

The terms used to decide which emails need the user's attention.

## Language

**VIP**:
A sender whose email cannot be missed, whatever their rank.
_Avoid_: Important person, senior official

**VIP entry**:
One person or one email domain on the VIP list, with exactly one VIP rule.

**VIP rule**:
What a VIP entry does to an email: Always, Direct or Never miss.
_Avoid_: Priority, level

**Always**:
The VIP rule that makes an email MUST DO even when the user is only copied.

**Direct**:
The VIP rule that makes an email MUST DO only when it is addressed to the user or asks them a question.

**Never miss**:
The VIP rule that guarantees an email is listed by name without making it MUST DO.

**Expired entry**:
A VIP entry whose last day has passed and which no longer affects sorting.

**Handler**:
The role that normally takes care of a delegated topic.
_Avoid_: Owner, delegate

**Always mine**:
A topic only the user can handle, so it is never delegated.
