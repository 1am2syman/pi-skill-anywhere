---
name: pi-skill-anywhere
description: Install and use the Pi extension that adds inline /skill autocomplete anywhere in the prompt editor.
---

# Pi Skill Anywhere

`pi-skill-anywhere` makes Pi's `/skill:name` autocomplete available after ordinary prompt text, not only at the beginning of a line.

## Install the Pi extension

Install the repository as a Pi package:

```bash
pi install git:github.com/1am2syman/pi-skill-anywhere
```

For a one-session test:

```bash
pi -e git:github.com/1am2syman/pi-skill-anywhere
```

Reload Pi after installing:

```text
/reload
```

## Use it

Type a slash after prompt text and choose a skill from the completion menu:

```text
Review this change with /tdd and summarize the risks with /code-review
```

The extension inserts `/skill:<name>` and leaves the token visible in the prompt. Pi's built-in behavior still handles a slash at the start of a line.

## Important behavior

- Skills are discovered from Pi's normal global and project skill locations.
- Matching is fuzzy by skill name and limited to 20 suggestions.
- The extension does not paste full `SKILL.md` bodies into the editor, avoiding prompt/UI bloat.
- The extension runs with Pi's permissions. Review source before installing it.

## Troubleshooting

If no skills appear, confirm that the skill is installed and visible to Pi, then run `/reload`. Project-local skills must be in `.pi/skills` or `.agents/skills`; user skills may be in `~/.agents/skills`.
