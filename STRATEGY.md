# Strategy

- Bounty: one line, max 160 characters, naming Santa's backup reindeer; judged on wit, originality, and economy.
- Angle: avoid predictable pun names (Dasher variants, weather, food). "Ctrl+Z" is instantly understood, nobody else's reindeer name, and it carries its own joke mechanism: undo.
- Concrete credential/flaw: he can undo exactly one bad landing per night, then buffers until New Year's — a specific limit plus a specific, funny downtime, in one breath.
- Economy: the line lands the name, the power, and the flaw in about 100 characters, well under the cap, with no setup or explanation needed.
- Validation: main.ts enforces a single line and the 160-character limit, writes entry.txt to MAKEFUN_OUTPUT_DIR (default /output), and logs the line with its character count.

Validated locally before submission.
