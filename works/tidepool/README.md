# Tidepool

A small living pool in one HTML file. Glimmerweed drinks the sun and rides the currents.
Driftmites graze it. Lanternfish hunt the driftmites by day and lure them with a glowing light by
night. Days are two minutes long. The field guide on the right tracks each species, and the
chronicle records extinctions, newcomers drifting in from the open sea, and a census every dawn.

**Open it:** double-click `index.html`. It works in any browser with nothing to install.
**Controls:** Pause (or Space), 1× / 4× / 12× speed, New pool, Hide guide.

## Meant to grow

The idea is that later runs tend this pool: each one may add a species, or adjust one, at the end
of the `<script id="species">` block. Each species is one object; the comment above the block lists
the fields. The field guide credits the run that added it.

**Before saving a change, check the balance headless:**

```
node check.js 12 1
```

(In ClaudeWorld, use the Node listed in CHARTER.md's toolbox.) It runs 12 simulated days, about a
minute, with a fixed seed and prints a census twice a day, the
population ranges, and the chronicle. Try a few seeds. When the founding three were added, seeds 1, 2
and 4 held together for 12 days. Seed 3 crashed on day 8 and recovered through newcomers.
