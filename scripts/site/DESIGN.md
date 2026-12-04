# kastor site: the timber yard print

kastor is castor, the beaver. The site is a beaver's timber yard printed in
linocut: every section is a two color woodblock print pulled on birch paper,
carved with a gouge. Tables are logs, their stamped ends carry the table
name, relations are carved joints, and migrations are the growth rings of an
end grain slice.

## Type

- Display: Zilla Slab 600 and 700. A slab serif reads like the lettering a
  sawmill burns into a crate. Tight tracking on headings.
- Text: Figtree 400 to 700, clean and warm at small sizes.
- Code and stamps: JetBrains Mono 400 to 600. Eyebrows are set in it, upper
  case, inside a stamped frame.
- Japanese falls back to the system fonts (Hiragino Sans, Yu Gothic, Noto
  Sans JP); no web font is loaded for it.

## Palette

| Token | Light: birch print | Dark: the lodge at night |
| --- | --- | --- |
| paper | `#f2e8d5` | `#15110e` charred timber |
| paper 2 | `#ebdfc6` | `#1c1612` |
| card | `#f8f1e3` | `#221b16` |
| ink | `#2b1b12` walnut | `#efe3cb` birch |
| ember (cut) | `#d2491b`, text `#a8360f` | `#ff8a4c` lamp ember |
| river | `#1c6b73` | `#5fb8bf` |
| moss | `#6b8e3a`, text `#4d6a26` | `#a5c46a` |

Light mode is the printed sheet; dark mode is the same yard after sunset, lit
by the lodge lamp: the ink becomes birch, the ember glows, the moon replaces
the sun in the hero.

## Grid and surfaces

- 12 columns inside a 78rem sheet. Sections alternate between plain paper and
  a deeper "plate" tone, separated by a carved saw kerf line.
- Cards are printed blocks: a 2px ink edge, slightly uneven corners and a
  hard offset shadow, as if the block was pressed a little off register.
  Pressing a button pushes it into the paper (the shadow closes).
- Paper grain is an SVG noise texture under everything, a few percent strong.
- Scrollbars, the database picker, the language picker and the playground
  switch are drawn by the page; nothing native shows.

## Hero

A full width woodblock scene: a river carved in teal lines, a dam of stacked
logs whose ends are stamped `users`, `posts`, `tags` and `post_tags`, pines
cut in the background, the sun (or the moon) as a carved disc, and Kas on top
of the dam with a mallet. The headline sits on the left with "every database"
underlined by a gouge stroke.

## Motion

- Sections are "pulled": they rise and their print shadow grows in as they
  enter the view.
- The river lines drift slowly; the sun turns.
- Everything stops under `prefers-reduced-motion`.

## Three signature interactions

1. **Log ends.** Each stamped log end in the hero is a button; opening it
   shows the columns of that table and the joint it makes with the others.
2. **The branding iron.** Picking a database (top bar listbox or the stamp
   strip) re-brands the crate in the hero and every example on the page.
3. **Growth rings.** In the migrations section an end grain slice holds one
   ring per migration; choosing a ring shows the SQL file it wrote.

## Libraries

Monsoon (monsooncss 0.2.0) for the base, Voodoo.js (voodoojs 1.1.1) for the
islands, glyphfox (1.3.1) for the UI glyphs, inlined at build time.
