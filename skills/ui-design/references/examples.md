# Correct and incorrect code

Read when writing or reviewing component markup. Class names assume the token names from [tokens.md](tokens.md) exposed as Tailwind v4 theme tokens (`bg-surface`, `text-foreground-secondary`, `p-card`, `gap-stack`, `rounded-card`) and the type utilities `type-<role>`. Use the names the app's design system actually exports.

Contents: [KPI card](#kpi-card) · [Table cell](#table-cell) · [Spacing](#spacing) · [Card with a table](#card-with-a-table) · [Status](#status) · [Motion](#motion) · [Empty state](#empty-state) · [Dark mode](#dark-mode) · [Buttons](#buttons)

## KPI card

Incorrect: invented decoration, heavy weight, palette color, no tabular digits.

```tsx
<Card className="p-6 shadow-lg">
  <div className="flex size-10 items-center justify-center rounded-full bg-blue-100">
    <Wallet className="text-blue-600" />
  </div>
  <p className="mt-4 text-xs uppercase tracking-widest text-gray-500">Total paid out</p>
  <p className="text-4xl font-bold">{formatMoney(total)}</p>
  <Sparkline data={fakeTrend} />
</Card>
```

Correct: label, value, and one line only because the API returns a comparison.

```tsx
<Card className="p-card">
  <p className="type-small text-foreground-secondary">Paid out, Dec so far</p>
  <p className="type-metric tabular-nums">{formatMoney(summary.paidOut)}</p>
  {summary.comparison ? (
    <Delta value={summary.comparison.change} polarity="higher-is-better" period={summary.comparison.label} />
  ) : null}
</Card>
```

## Table cell

Incorrect: centred number, hand formatting, hyphen as minus, a zero for missing data.

```tsx
<td className="text-center">{amount ? amount.toFixed(2) : 0}</td>
```

Correct: right-aligned tabular number from the shared formatter; a missing value shows "-".

```tsx
<td className="text-right tabular-nums">
  {amount == null ? <span className="text-foreground-tertiary">-</span> : formatAmount(amount)}
</td>
```

`formatAmount` uses `Intl.NumberFormat` and returns the true minus sign `−` for negative values.

## Spacing

Incorrect: arbitrary values, `space-y`, and raw line height.

```tsx
<section className="space-y-5 px-[22px] leading-snug">
```

Correct: semantic spacing tokens with `gap`, line height from the type role.

```tsx
<section className="flex flex-col gap-section px-page type-body">
```

## Card with a table

Incorrect: a second frame and radius inside the card, a card inside a card.

```tsx
<Card className="p-4">
  <Card className="rounded-xl border">
    <Table className="rounded-lg border" />
  </Card>
</Card>
```

Correct: the card clips the table; the table has no frame of its own.

```tsx
<Card className="overflow-clip">
  <CardHeader>…</CardHeader>
  <Table />
</Card>
```

## Status

Incorrect: color alone.

```tsx
<span className="size-2 rounded-full bg-green-500" />
```

Correct: the design-system badge with text.

```tsx
<Badge variant="success">Paid</Badge>
```

## Motion

Incorrect: everything transitions, `ease-in` on entry, scale from 0, a row that scales on press.

```tsx
<div className="transition-all duration-300 ease-in data-[starting-style]:scale-0" />
<tr className="active:scale-95" />
```

Correct: named properties and motion tokens; the popover grows from its trigger; rows change background.

```tsx
<Popover.Popup className="origin-(--transform-origin) transition-[opacity,scale] ease-out data-[starting-style]:scale-96 data-[starting-style]:opacity-0" />
<tr className="hover:bg-muted-hover active:bg-muted-pressed" />
```

Check the primitive library's current state attributes and the Tailwind syntax for duration tokens before copying ([design-system-build.md](design-system-build.md#theme-wiring)).

## Empty state

Incorrect: an empty grid with a vague line, a colored circle and an exclamation mark.

```tsx
<div className="text-center">
  <div className="mx-auto size-16 rounded-full bg-purple-100">📭</div>
  <p>No data yet!</p>
</div>
```

Correct: what will appear and the action that creates it.

```tsx
<EmptyState
  description="Authorizations appear here after the account owner uses your link."
  action={<Button onClick={generateLink}>Generate link</Button>}
/>
```

## Dark mode

Incorrect: per-component dark overrides.

```tsx
<div className="bg-white text-black dark:bg-zinc-900 dark:text-white" />
```

Correct: tokens that switch with the theme.

```tsx
<div className="bg-surface text-foreground" />
```

## Buttons

Incorrect: three filled buttons, an arrow on every label, a generic label.

```tsx
<Button>Submit →</Button>
<Button>Export →</Button>
<Button>Settings →</Button>
```

Correct: one primary action named by its verb; the others are secondary.

```tsx
<Button>Create payout</Button>
<Button variant="outline">Export</Button>
```
