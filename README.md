# Table Rollup

Table Rollup merges the Markdown tables from many notes into one table. Your data stays in your notes.

Table Rollup is a view for the core Bases plugin. The base selects the notes, and Table Rollup draws one merged table from their tables.
<img src="https://raw.githubusercontent.com/theluckystrike/table-rollup/HEAD/docs/table-rollup.gif" alt="A base of 20 meeting notes shown as one merged table, sorted by hours, then grouped by owner with subtotals" width="720">

Free includes tables from up to 50 notes, sorting, search, embeds, and live updates. Pro adds summaries, subtotals, filters, exports, and task rollups for $29 lifetime (one-time) or $9/mo monthly (cancel anytime) through [GitHub Sponsors ($29 lifetime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time&metadata_source=table-rollup) or [GitHub Sponsors ($9/mo monthly)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring&metadata_source=table-rollup).

## 30-second workflow quickstart

1. Enable Bases and Table Rollup in Obsidian Settings, then open a `.base` file that selects notes containing Markdown tables.
2. Open the view menu in the base toolbar, add a view of type Table rollup, and optionally set Under heading to pull tables from a specific section.
3. Click any column header to sort, type in the Find rows box to narrow results, or embed `![[Your base.base#View name]]` inside a review note.

```markdown
| Task | Owner | Hours |
| --- | --- | --- |
| Draft the plan | Ana | 2 |
```

## Features

### One table from many notes

Each note in the base gives the rows of its table under the heading that you choose. The merged table matches the columns by name. Case, bold text and column order do not matter, so "Owner" and "owner" go into the same column. A column that only some notes have is added at the end. Repeated column names get a number. The number does not replace a name that you wrote in the source table. A Source column links to each note.

<img src="https://raw.githubusercontent.com/theluckystrike/table-rollup/HEAD/docs/merge-tables.png" alt="Merged table of 64 action items from 20 meeting notes with a Source column" width="720">

### Sort by any column

Click a column header to sort. Click again to reverse, and a third time to restore the note order. Numbers sort as numbers, and empty cells stay at the end.

<img src="https://raw.githubusercontent.com/theluckystrike/table-rollup/HEAD/docs/sort.png" alt="The merged table sorted by the Hours column, largest first" width="720">

### Find rows

Type in the "Find rows" box above the table to keep only the rows whose cells or source note name hold that text. The match is case insensitive. The summary row and the group subtotals then add up only the rows that are left. Select X or press Escape to clear the find box, or select Reset (or run the "Clear sort and find in the active rollup" command) to clear both the active sort and search text at once.

<img src="https://raw.githubusercontent.com/theluckystrike/table-rollup/HEAD/docs/find-rows.png" alt="The find box above the table with a narrow set of rows" width="720">

### Live update and embeds

When you edit a source note, the merged table draws again after a short delay. You can embed the view in any note with `![[Your base.base#View name]]`, for example in a weekly review.

<img src="https://raw.githubusercontent.com/theluckystrike/table-rollup/HEAD/docs/embedded.png" alt="The merged table embedded in a weekly review note" width="720">

### Summary rows and group subtotals (Pro)

Add a summary row with the sum, average, count, smallest or largest value of each column. Sum, average, min and max apply only to columns where every filled cell is a number. Values such as "$1,200.50", "₫1,000", "$-12" and "12 %" count as numbers. Small values such as `1e-3` keep up to six decimal places in the summary. Group the rows by any column, or by Source, to get a subtotal for each group.

<img src="https://raw.githubusercontent.com/theluckystrike/table-rollup/HEAD/docs/group-subtotals.png" alt="Rows grouped by owner with a subtotal of hours per owner and a grand total" width="720">

### Filter rows (Pro)

Keep only the rows where a column contains, equals or does not equal a value, or where a number is larger or smaller than a value. The summary row counts only the remaining rows.

<img src="https://raw.githubusercontent.com/theluckystrike/table-rollup/HEAD/docs/filter.png" alt="Only rows whose status is not done, with the open hours summed" width="720">

### Task list rollup (Pro)

Set Read to Tasks to collect the task list items under a heading instead of a table. The merged table has the columns Task, Done and Due. Due comes from a date after the calendar emoji (U+1F4C5), the format that the Tasks plugin writes.

<img src="https://raw.githubusercontent.com/theluckystrike/table-rollup/HEAD/docs/task-rollup.png" alt="Follow-up tasks from ten meeting notes with done state and due date" width="720">

### Export to a note or CSV (Pro)

Export the merged table, with its filter and sort, to a new Markdown note or a CSV file. With the Source column on, each Markdown row links to its source note. A summary row, if set, ends the Markdown table, not the CSV file. Use the buttons above the table or the two export commands.

<img src="https://raw.githubusercontent.com/theluckystrike/table-rollup/HEAD/docs/export.png" alt="A new note that holds the exported Markdown table with source links" width="720">

## Install

1. Open "Settings → Community plugins" and turn off restricted mode.
2. Select "Browse", search for "Table Rollup", then select "Install" and "Enable".
3. Make sure that the core plugin "Bases" is on ("Settings → Core plugins").

To install by hand, copy `main.js`, `manifest.json` and `styles.css` from the latest release into `<vault>/.obsidian/plugins/table-rollup/`. Then enable the plugin. You need Obsidian 1.13.4 or later.

## Usage

1. Create a base, or open one. Set its filters so that it selects the notes with your tables, for example a folder or a tag.
2. Select the view menu in the base toolbar and add a view of the type "Table rollup".
3. Open the view options. In "Under heading", type the heading above your tables, for example `Action items`.

Table Rollup uses the first table under that heading in each note, including tables in sub-sections. Leave "Under heading" empty to use the first table of each note. Tables in code blocks and in the front matter are ignored. Tables inside callouts and quotes are read.

## Pro

The free version merges the tables under one heading from up to 50 notes that have rows, with column sort, the find box, the Source column, embeds and live update. When more notes have rows, the table says how many it left out.

Pro removes the 50-note limit and adds summary rows, group subtotals, row filters, export to Markdown or CSV, and the task list rollup. Follow these steps to turn on Pro.

1. Sponsor through [GitHub Sponsors ($29 lifetime one-time)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time&metadata_source=table-rollup) or [$9/mo monthly (cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring&metadata_source=table-rollup).
2. In settings, select "Sign in with GitHub" and enter the code at github.com/login/device.

The status line shows your account and tier. Your view options stay saved and work again when Pro is on.

## Settings

After a minor or major update, this plugin opens one What's new tab in the background. The tab and settings card suggest other NoteMods plugins and Zovo Chat and link to notemods.com for feedback ([privacy](https://notemods.com/privacy/)). The tab sends no data. Turn the tab off in Settings.

The view options are in the base toolbar. They are saved with each view in the base file.

| Option | What it does |
| --- | --- |
| Read | Tables, or Tasks (Pro). |
| Under heading | The heading above the tables. Empty means any heading. |
| Which table | First, second, third or all tables under the heading. |
| Columns | Column names to show, in this order. Empty shows all columns. |
| Show source column | Shows or hides the Source column. |
| Find rows (box above the table) | Keeps only the rows that hold the text. |
| Summary row (Pro) | None, sum, average, count, min or max. |
| Group by column (Pro) | A column name, or Source. |
| Filter column, rule and value (Pro) | Keeps only the rows that match. |

The settings tab has the Pro section (sign in, status and Refresh), "Live update delay" (ms before a redraw, 100 to 2000, default 300) and the What's new switch.

## FAQ

### Does Table Rollup change my notes?

No. It only reads notes. Export creates a new file.

## NoteMods Pro

One sponsorship activates Pro in this plugin and across every NoteMods plugin. Choose [$29 lifetime one-time on GitHub Sponsors](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time&metadata_source=table-rollup) or [$9/mo monthly on GitHub Sponsors](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring&metadata_source=table-rollup) (cancel anytime).

| Plan | Price | Included |
| --- | --- | --- |
| Free | $0 | Core features with no account required |
| NoteMods Pro | $29 lifetime once or $9/mo monthly (cancel anytime) | All Pro features in this plugin and every NoteMods plugin |

Explore the [NoteMods starter vault](https://notemods.com/starter-vault/), browse [NoteMods tools](https://notemods.com/tools/), or use the [quick install guide](https://notemods.com/install-now/) to get set up in minutes.

## Payment, account and network

The core features are free. Pro features need a GitHub Sponsors sponsorship of theluckystrike: $9 a month or more, or $29 once. A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply. Your notes stay readable and editable with or without Pro.

[One payment turns on Pro in every NoteMods plugin](https://notemods.com/pro/).

GitHub handles the payment. Sponsor at https://notemods.com/pro/go?p=table-rollup&s=readme. You need no account for the free features. Pro needs the GitHub account that sponsors.

Until you select "Sign in with GitHub" in the settings, Table Rollup makes no network requests. Sign in uses the GitHub device flow. Table Rollup sends its public client ID and the scope `read:user` to `https://github.com/login/device/code` and shows you a code. While you enter the code at https://github.com/login/device, it asks `https://github.com/login/oauth/access_token` every few seconds to check the sign-in status. The scope permits profile reads only. GitHub needs this access to show the sponsorship tier. It grants no repository scope and no write access.

After sign in, Table Rollup sends one query to `https://api.github.com/graphql`. It checks if the signed-in account sponsors theluckystrike. It asks for the tier and the total payment to theluckystrike. The plugin reuses a successful check for 7 days. Failed checks can retry after 6 hours. Select Refresh to request an earlier check. It sends no note content, file names or other vault data, and it has no telemetry.

After a successful check, Pro can work offline for up to 14 days. Sign out or a negative sponsorship answer turns Pro off. The plugin stores the GitHub token through the secret storage API of Obsidian. It does not put the token in its saved settings or its local sponsorship data. The local storage of this device keeps your GitHub login, the tier and the time of the last check. Sign out clears the token. You can also revoke the access in your GitHub settings, under Applications.

## Support

Plugin page: [table-rollup](https://notemods.com/plugins/table-rollup/).

Report bugs and feature requests in this repository's GitHub issues. Add your Obsidian version and a small sample note.

## Community

Questions, bugs or plugin ideas? Talk to me and other Obsidian users in [Zovo Chat](https://t.me/+k2MM-BIc7SQ5OWM0) on Telegram. It has a topic for these plugins. You can also open an issue here.

## Free and Pro comparison

| Feature | Free | NoteMods Pro ($29 once or $9 monthly) |
| --- | --- | --- |
| Core plugin workflow | Included | Included |
| Saved presets and Pro options | Limited | Included across all 278+ NoteMods plugins |
| Activation method | None needed | Instant GitHub sign-in with no license keys |
| Obsidian Starter Vaults | [35 free Starter Vaults](https://notemods.com/starter-vault/) | [35 free Starter Vaults](https://notemods.com/starter-vault/) |

- [Get lifetime Pro ($29 once)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time)
- [Sponsor $9/mo monthly (cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring)
- [Try 60 free Obsidian browser tools](https://notemods.com/tools/)
- [Download 35 Obsidian Starter Vaults](https://notemods.com/starter-vault/)

## Need a custom Obsidian plugin for work

If your team needs a workflow beyond off-the-shelf plugins, [NoteMods Custom](https://notemods.com/custom/) builds private Obsidian plugins with fixed scopes ($199 tweak, $999 sprint, or $9,999 same-day dedicated build). If you only want Pro features across every NoteMods plugin, [NoteMods Pro](https://notemods.com/pro/) covers the full catalog for $9/mo monthly or $29 lifetime.
