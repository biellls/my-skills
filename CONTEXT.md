# Skills

A personal collection of agent skills (slash commands and behaviours) loaded by Claude Code and other Agent-Skills-standard harnesses. Skills are organised into buckets under `skills/`.

## Language

### The collection

**Skill**:
A single unit of agent capability — a folder containing a `SKILL.md` plus any reference docs, scripts, or templates it owns.

**Bucket**:
A top-level folder under `skills/` grouping related **Skills** (`engineering/`, `productivity/`, …).

**User-invoked skill**:
A **Skill** reachable only when the human types its name (`disable-model-invocation: true`). Its `description` is human-facing.

**Model-invoked skill**:
A **Skill** reachable by the model or the user. Its `description` carries rich trigger phrasing so auto-invocation can fire.

## Relationships

- A **Bucket** holds many **Skills**; each **Skill** is exactly one of **User-invoked** or **Model-invoked**.
