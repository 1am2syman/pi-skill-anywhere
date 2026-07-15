# pi-skill-anywhere

Inline `/skill` autocomplete anywhere in the [Pi](https://pi.dev/) prompt editor.

Pi's built-in slash completion is focused on the start of a line. This extension adds the same skill picker after ordinary prompt text:

```text
Review this change with /tdd and summarize the risks with /code-review
```

Selecting a result inserts `/skill:<name>` followed by a space. The token remains visible in the prompt; the full skill body is not pasted into the editor.

## Install as a Pi package

```bash
pi install git:github.com/1am2syman/pi-skill-anywhere
```

Then reload Pi:

```text
/reload
```

For a one-session test:

```bash
pi -e git:github.com/1am2syman/pi-skill-anywhere
```

## Install the companion skill with Vercel's `skills` CLI

This repository also contains a standards-compliant `SKILL.md` at `skills/pi-skill-anywhere/SKILL.md`:

```bash
npx skills add 1am2syman/pi-skill-anywhere --skill pi-skill-anywhere
```

The `skills` CLI installs the instructional skill for supported coding agents. To load the autocomplete extension itself, use the Pi package command above.

## What it does

- Adds `/` as an autocomplete trigger after whitespace anywhere in the editor.
- Supports both `/name` and `/skill:name` while typing.
- Uses fuzzy skill-name matching and shows up to 20 results.
- Discovers global and project skills using Pi's normal skill loader.
- Delegates non-skill completion to Pi's built-in provider.
- Leaves full skill content out of the editor, keeping prompts readable.

## Security

Pi extensions execute with the host user's permissions. Review `extensions/skill-anywhere.ts` before installing third-party code.

## Development

```bash
npm run smoke
npm pack --dry-run
```

## License

MIT
