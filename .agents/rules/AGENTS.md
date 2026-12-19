# BTSW Marketplace — Canonical Rules Reference

See root [AGENTS.md](../../AGENTS.md) for the complete governing rulebook.

All agents operating in this repository MUST:
1. Read `AGENTS.md` and relevant `context/*.md` files before modifying any code.
2. Output the **Pre-Flight Grounding Card** before every code-editing call.
3. Enforce SQLite-first → Supabase-ready repository boundaries, single-knob CSS variables in `globals.css`, Atomic shadcn/Radix UI registration in `context/ui-registry.md`, and the Stop & Test Gate after every vertical slice.
