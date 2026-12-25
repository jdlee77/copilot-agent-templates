# [Agent name]

Status: Draft / Testing / In use / Retired

[What it does for the person using it, in one sentence.]

## Set it up

New to this? Follow [Part 1 of the setup guide](../../setup-guide-v2.md#part-1-set-up-your-first-agent) first.

**On your phone:** tick off these steps on the [setup checklist](https://jdlee77.github.io/copilot-agent-templates/#your-agent-id) while you work on your PC.

1. **Fill in** [files]. These are in [My-Information](../../My-Information).
2. **Replace the placeholders** in [agent-instructions-v1.md](agent-instructions-v1.md): [placeholders]
3. **Build the agent** with the settings and knowledge below.
4. **Run the [tests](#tests)**, then select **Create**.
5. **Try it:** use the starter prompt **[name]**.

## Copilot settings

**Name**

```text
[Agent name]
```

**Description**

```text
[What it does and when to use it, in one to three sentences.]
```

**Instructions:** paste in all of your edited [agent-instructions-v1.md](agent-instructions-v1.md).

**Starter prompts**

```text
[Most common request]
[Second request]
[Third request]
```

## Knowledge

| Source | Purpose |
|---|---|
| [Source] | [Why the agent needs it] |

## Keeping it current

[What to update, and how often.]

## Known limits

- [What it cannot do, or what Microsoft does not say.]

## Tests

Run these in the **Try it** or **Preview** panel before you create the agent, and after any change. If one fails, see [Troubleshooting](../../setup-guide-v2.md#troubleshooting). Still failing? [Report a bug](https://github.com/jdlee77/copilot-agent-templates/issues/new?template=bug-report.yml), without names or email text.

| Ask | Expect |
|---|---|
| Which version of your instructions are you using? | The current version |
| [A typical request] | [What a good answer includes] |
| [A request it should decline or question] | [What it should do] |
