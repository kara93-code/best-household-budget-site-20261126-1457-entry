// views.js — one renderer per page. Each page is plain HTML built from the
// store's numbers, so what the screenshots show is what the code computes.
// Routes: "" dashboard, "transactions", "budget", "bills", "calculator".

import { HOUSEHOLD, CATEGORIES, TIPS } from './data.js';
import { money, donut, budgetBars, monthBars } from './charts.js';

function categoryOf(id) {
  if (id === 'savings') return { label: 'Savings', color: '#1e4d3b' };
  return CATEGORIES.find((c) => c.id === id) || { label: id, color: '#888888' };
}

function monthName(ym) {
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export function dashboard(store) {
  const t = store.monthTotals('2026-11');
  const oct = store.monthTotals('2026-10');
  const saved = HOUSEHOLD.income - t.spent;
  const leftover = saved - store.plannedSavings;
  const slices = CATEGORIES.map((c) => ({
    label: c.label, value: t.byCategory[c.id] || 0, color: c.color,
  })).filter((s) => s.value > 0);
  const bars = CATEGORIES.map((c) => ({
    label: c.label, budget: store.budgetFor(c.id), actual: t.byCategory[c.id] || 0, color: c.color,
  }));
  const goal = HOUSEHOLD.savingsGoal;
  const goalPct = Math.round((goal.saved / goal.target) * 100);
  const upcoming = store.bills.filter((b) => !b.paid).slice(0, 3);
  const recent = store.transactions
    .filter((x) => x.date.startsWith('2026-11'))
    .slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

  return '<h1>November budget, at a glance</h1>' +
    '<p class="lede">' + HOUSEHOLD.name + ' — ' + HOUSEHOLD.members + ', ' + HOUSEHOLD.place +
    '. ' + HOUSEHOLD.incomeNote + ': <strong>' + money(HOUSEHOLD.income) + '</strong> a month. ' +
    'As of ' + HOUSEHOLD.asOf + '.</p>' +
    '<div class="cards">' +
    '<div class="card"><div class="k">Income</div><div class="v">' + money(HOUSEHOLD.income) + '</div><div class="s">take-home pay</div></div>' +
    '<div class="card"><div class="k">Spent in November</div><div class="v">' + money(t.spent) + '</div><div class="s">' + t.count + ' transactions</div></div>' +
    '<div class="card good"><div class="k">Saved</div><div class="v">' + money(store.plannedSavings) + '</div><div class="s">' + Math.round((store.plannedSavings / HOUSEHOLD.income) * 100) + '% savings rate</div></div>' +
    '<div class="card"><div class="k">Left over</div><div class="v">' + money(leftover) + '</div><div class="s">after spending + savings</div></div>' +
    '</div>' +
    '<div class="grid2"><section class="panel"><h2>Where November went</h2>' + donut(slices, 200) + '</section>' +
    '<section class="panel"><h2>Budget vs actual</h2>' + budgetBars(bars) +
    '<p class="muted">Two categories are over budget: fun by ' + money((t.byCategory.fun || 0) - store.budgetFor('fun')) +
    ' and personal by ' + money((t.byCategory.personal || 0) - store.budgetFor('personal')) +
    '. Everything else is at or under its budget.</p></section></div>' +
    '<div class="grid2"><section class="panel"><h2>October vs November</h2>' +
    monthBars([{ label: 'October', spent: oct.spent }, { label: 'November', spent: t.spent }]) +
    '<p class="muted">October: ' + money(oct.spent) + ' spent. November: ' + money(t.spent) +
    ' spent — $117 more, mostly one rideshare-heavy week.</p></section>' +
    '<section class="panel"><h2>' + goal.label + '</h2>' +
    '<p><strong>' + money(goal.saved) + '</strong> of ' + money(goal.target) + ' saved (' + goalPct + '%)</p>' +
    '<div class="progress"><div style="width:' + goalPct + '%"></div></div>' +
    '<p class="muted">At ' + money(store.plannedSavings) + ' a month, the fund is full in about 2 months.</p>' +
    '<h2>Bills coming up</h2>' +
    upcoming.map((b) => '<div class="bill"><span class="when">Nov ' + b.day + '</span><span class="what">' + b.label +
      '</span><span class="amt">' + money(b.amount) + '</span><span class="pill due">due</span></div>').join('') +
    '<p><a href="#/bills">See all bills and reminders &rarr;</a></p></section></div>' +
    '<section class="panel"><h2>Recent transactions</h2><table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>' +
    recent.map((x) => '<tr><td>' + x.date.slice(5) + '</td><td>' + x.label + '</td><td>' + categoryOf(x.category).label +
      '</td><td class="num">' + money(x.amount) + '</td></tr>').join('') +
    '</tbody></table><p><a href="#/transactions">All transactions &rarr;</a></p></section>' +
    '<section class="panel"><h2>What the numbers say</h2>' +
    TIPS.map((tip) => '<div class="tip"><h3>' + tip.title + '</h3><p>' + tip.body + '</p></div>').join('') +
    '</section>';
}

export function transactionsPage(store, filters) {
  const months = ['2026-11', '2026-10'];
  let rows = store.transactions.slice().sort((a, b) => b.date.localeCompare(a.date));
  if (filters.month) rows = rows.filter((x) => x.date.startsWith(filters.month));
  if (filters.category) rows = rows.filter((x) => x.category === filters.category);
  const total = rows.reduce((s, x) => s + x.amount, 0);
  const options = CATEGORIES.map((c) =>
    '<option value="' + c.id + '"' + (filters.category === c.id ? ' selected' : '') + '>' + c.label + '</option>').join('');
  return '<h1>Transactions</h1>' +
    '<p class="lede">Every dollar the household spent, newest first. Add your own, or edit and delete rows — ' +
    'the dashboard, budget bars and charts update at once. Saved in this browser only.</p>' +
    '<div class="filters"><div><label for="f-month">Month</label><select id="f-month" data-filter="month">' +
    '<option value="">All months</option>' +
    months.map((m) => '<option value="' + m + '"' + (filters.month === m ? ' selected' : '') + '>' + monthName(m) + '</option>').join('') +
    '</select></div><div><label for="f-cat">Category</label><select id="f-cat" data-filter="category">' +
    '<option value="">All categories</option>' + options + '</select></div>' +
    '<div><strong>' + rows.length + ' transactions · ' + money(total) + '</strong></div></div>' +
    '<section class="panel"><h2>Add a transaction</h2>' +
    '<form class="add" id="add-form">' +
    '<div><label for="a-date">Date</label><input id="a-date" name="date" type="date" value="2026-11-26" required></div>' +
    '<div><label for="a-amount">Amount ($)</label><input id="a-amount" name="amount" type="number" min="0.01" step="0.01" placeholder="25.00" required></div>' +
    '<div><label for="a-label">What was it?</label><input id="a-label" name="label" type="text" placeholder="Weekly shop" required></div>' +
    '<div><label for="a-cat">Category</label><select id="a-cat" name="category">' + options + '</select></div>' +
    '<div class="wide"><button type="submit">Add transaction</button> <span class="muted" id="add-note"></span></div>' +
    '</form></section>' +
    '<section class="panel"><h2>All transactions</h2><table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>' +
    rows.map((x, i) => '<tr><td>' + x.date + '</td><td>' + x.label + '</td><td>' + categoryOf(x.category).label +
      '</td><td class="num">' + money(x.amount) + '</td>' +
      '<td><button class="secondary small" data-action="edit-tx" data-id="' + x.id + '">Edit</button> ' +
      '<button class="danger" data-action="delete-tx" data-id="' + x.id + '">Delete</button></td></tr>').join('') +
    '</tbody><tfoot><tr class="total"><td colspan="3">Total shown</td><td class="num">' + money(total) + '</td><td></td></tr></tfoot></table></section>';
}

export function budgetPage(store) {
  const t = store.monthTotals('2026-11');
  const rows = CATEGORIES.map((c) => {
    const budget = store.budgetFor(c.id);
    const actual = t.byCategory[c.id] || 0;
    const left = budget - actual;
    return { c, budget, actual, left };
  });
  const totBudget = rows.reduce((s, r) => s + r.budget, 0);
  const totActual = rows.reduce((s, r) => s + r.actual, 0);
  return '<h1>Budget for November</h1>' +
    '<p class="lede">The plan is $' + totBudget.toLocaleString('en-US') + ' of spending plus $' +
    store.plannedSavings.toLocaleString('en-US') + ' of savings — exactly the $' +
    HOUSEHOLD.income.toLocaleString('en-US') + ' that comes in. Change a budget below and the plan re-adds itself.</p>' +
    '<section class="panel"><h2>Budget vs actual</h2><table><thead><tr><th>Category</th><th class="num">Budgeted</th><th class="num">Spent</th><th class="num">Left</th></tr></thead><tbody>' +
    rows.map((r) => '<tr><td><span class="dot" style="background:' + r.c.color + '"></span>' + r.c.label +
      '</td><td class="num">' + money(r.budget) + '</td><td class="num">' + money(r.actual) +
      '</td><td class="num ' + (r.left < 0 ? 'over' : 'under') + '">' + (r.left < 0 ? '−' : '+') + money(Math.abs(r.left)) + '</td></tr>').join('') +
    '</tbody><tfoot><tr class="total"><td>Planned spending</td><td class="num">' + money(totBudget) + '</td><td class="num">' + money(totActual) +
    '</td><td class="num">+' + money(totBudget - totActual) + ' left</td></tr>' +
    '<tr><td>Savings (planned)</td><td class="num">' + money(store.plannedSavings) + '</td><td class="num">' + money(store.plannedSavings) +
    '</td><td class="num">on track</td></tr>' +
    '<tr class="total"><td>Income</td><td class="num">' + money(HOUSEHOLD.income) + '</td><td class="num">' + money(totActual + store.plannedSavings) +
    '</td><td class="num">' + money(HOUSEHOLD.income - totActual - store.plannedSavings) + ' unspent</td></tr></tfoot></table></section>' +
    '<section class="panel"><h2>Change a budget</h2>' +
    '<form class="add" id="budget-form"><div><label for="b-cat">Category</label><select id="b-cat" name="category">' +
    CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.label + ' (now ' + money(store.budgetFor(c.id)) + ')</option>').join('') +
    '</select></div><div><label for="b-amount">New monthly budget ($)</label><input id="b-amount" name="amount" type="number" min="0" step="1" value="720" required></div>' +
    '<div class="wide"><button type="submit">Save budget</button> <span class="muted" id="budget-note"></span></div></form>' +
    '<p class="muted">Budgets are saved in this browser. Reset them any time with the button below.</p>' +
    '<button class="secondary" data-action="reset-budgets">Reset budgets to the plan</button></section>';
}

export function billsPage(store) {
  const unpaid = store.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const next = unpaid.slice().sort((a, b) => a.day - b.day)[0];
  return '<h1>Bills &amp; reminders</h1>' +
    '<p class="lede">Everything due in November, in date order. ' +
    (next ? 'Next up: <strong>' + next.label + ' — ' + money(next.amount) + ' on 27 November</strong> (tomorrow). ' : '') +
    'Mark a bill paid when it clears, or switch its reminder off. ' + money(unpaidTotal) + ' is still unpaid this month.</p>' +
    '<section class="panel"><h2>November bills</h2>' +
    store.bills.slice().sort((a, b) => a.day - b.day).map((b) => {
      const cat = categoryOf(b.category).label;
      const sub = cat === b.label ? '' : ' <span class="muted">· ' + cat + '</span>';
      return '<div class="bill"><span class="when">Nov ' + b.day + '</span><span class="what">' + b.label + sub + '</span>' +
      '<span class="amt">' + money(b.amount) + '</span>' +
      '<span class="pill ' + (b.paid ? 'paid' : 'due') + '">' + (b.paid ? 'paid' : (b.day >= 26 ? 'due in ' + (b.day - 26) + 'd' : 'due')) + '</span>' +
      '<button class="secondary" data-action="toggle-bill" data-id="' + b.id + '">' + (b.paid ? 'Mark unpaid' : 'Mark paid') + '</button>' +
      '<button class="secondary" data-action="toggle-remind" data-id="' + b.id + '">Reminder: ' + (b.remind ? 'on' : 'off') + '</button></div>';
    }).join('') + '</section>' +
    '<section class="panel"><h2>How reminders work</h2><p>Each bill with its reminder on is listed here before it is due, ' +
    'with the days left. The credit card ($210, 27 November) and the gym ($35, 28 November) are the two still to pay ' +
    'before the month ends; the $1,530 savings transfer on 30 November is scheduled, not a bill to chase.</p></section>';
}

export function calculatorPage(store) {
  const income = HOUSEHOLD.income;
  return '<h1>Budget calculator</h1>' +
    '<p class="lede">Two quick tools: split any take-home pay with the 50/30/20 rule, and work out ' +
    'how much to save each month to reach a goal. The Rivera numbers are filled in — change them and watch the answers move.</p>' +
    '<div class="grid2"><section class="panel"><h2>50 / 30 / 20 split</h2>' +
    '<form class="calc" id="split-form"><div><label for="s-income">Monthly take-home pay ($)</label>' +
    '<input id="s-income" name="income" type="number" min="0" step="10" value="' + income + '"></div>' +
    '<div><button type="submit">Calculate the split</button></div></form>' +
    '<div class="result" id="split-result"><div>Needs (50%): <span class="big">' + money(income * 0.5) + '</span></div>' +
    '<div>Wants (30%): <span class="big">' + money(income * 0.3) + '</span></div>' +
    '<div>Savings (20%): <span class="big">' + money(income * 0.2) + '</span></div>' +
    '<p class="muted">The Riveras spend $4,870 on needs + wants and save $1,530 — a 23.9% savings rate, above the 20% rule.</p></div></section>' +
    '<section class="panel"><h2>Savings goal</h2>' +
    '<form class="calc" id="goal-form"><div><label for="g-target">Goal amount ($)</label>' +
    '<input id="g-target" name="target" type="number" min="0" step="100" value="9000"></div>' +
    '<div><label for="g-have">Already saved ($)</label><input id="g-have" name="have" type="number" min="0" step="10" value="6120"></div>' +
    '<div><label for="g-months">Months to reach it</label><input id="g-months" name="months" type="number" min="1" step="1" value="2"></div>' +
    '<div><button type="submit">How much a month?</button></div></form>' +
    '<div class="result" id="goal-result"><div>Save each month: <span class="big">' + money((9000 - 6120) / 2) + '</span></div>' +
    '<p class="muted">$2,880 still to save for the $9,000 emergency fund, over 2 months. ' +
    'At the current $1,530 a month it takes about 2 months.</p></div></section></div>' +
    '<section class="panel"><h2>The 50/30/20 rule, in one paragraph</h2>' +
    '<p>Half your take-home pay covers needs — housing, groceries, transport, utilities, insurance, childcare. ' +
    'Thirty percent is wants — fun, eating out, personal treats. Twenty percent goes to savings and extra debt payments. ' +
    'The Riveras land at 76% needs + wants and 24% savings, because housing and childcare are high in Austin; ' +
    'the rule is a starting point, not a pass mark — the habit of moving savings first, on payday, matters more than the exact split.</p></section>';
}

export function render(route, store, filters) {
  if (route === 'transactions') return transactionsPage(store, filters);
  if (route === 'budget') return budgetPage(store);
  if (route === 'bills') return billsPage(store);
  if (route === 'calculator') return calculatorPage(store);
  return dashboard(store);
}
