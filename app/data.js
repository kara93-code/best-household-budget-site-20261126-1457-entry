// Lumbung — the Rivera household's numbers.
// Every figure below is one household's real example month, and the totals
// are computed from these rows, never typed twice: November spending is the
// sum of the November transactions, savings is income minus spending, and
// the leftover is what is left after savings. Change a row and every card,
// chart and table on the site moves with it.

export const HOUSEHOLD = {
  name: 'The Rivera household',
  members: 'Maya & Daniel, with Sofia (9) and Leo (6)',
  place: 'Austin, Texas',
  month: 'November 2026',
  asOf: '26 November 2026',
  income: 6400,
  incomeNote: 'Take-home pay, both salaries combined',
  savingsGoal: { label: 'Emergency fund', target: 9000, saved: 6120 },
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#1e4d3b', budget: 1850 },
  { id: 'groceries', label: 'Groceries', color: '#c96f3f', budget: 720 },
  { id: 'transport', label: 'Transport', color: '#3e7a5e', budget: 480 },
  { id: 'utilities', label: 'Utilities & bills', color: '#7a9e8a', budget: 310 },
  { id: 'insurance', label: 'Insurance', color: '#8a6d4b', budget: 260 },
  { id: 'childcare', label: 'Childcare & school', color: '#b98a2f', budget: 650 },
  { id: 'health', label: 'Health', color: '#4b7a8a', budget: 180 },
  { id: 'fun', label: 'Fun & eating out', color: '#c25b6b', budget: 220 },
  { id: 'personal', label: 'Personal', color: '#6b5b8a', budget: 200 },
];

// Savings is planned, not spent: 1850+720+480+310+260+650+180+220+200 = 4870
// budgeted spending, plus 1530 planned savings = 6400 income. The budget
// table on the site shows this arithmetic line by line.
export const PLANNED_SAVINGS = 1530;

export const TRANSACTIONS = [
  // November 2026 — 30 rows, spending $4,812.
  { date: '2026-11-01', category: 'housing', label: 'Rent', amount: 1850.0 },
  { date: '2026-11-02', category: 'groceries', label: 'Market shop', amount: 142.3 },
  { date: '2026-11-03', category: 'utilities', label: 'Internet', amount: 69.0 },
  { date: '2026-11-03', category: 'transport', label: 'Fuel', amount: 48.2 },
  { date: '2026-11-04', category: 'transport', label: 'Metro pass', amount: 85.0 },
  { date: '2026-11-05', category: 'childcare', label: 'After-school club', amount: 420.0 },
  { date: '2026-11-05', category: 'childcare', label: 'Nursery', amount: 230.0 },
  { date: '2026-11-06', category: 'groceries', label: 'Weekly shop', amount: 98.45 },
  { date: '2026-11-07', category: 'fun', label: 'Cinema night', amount: 42.0 },
  { date: '2026-11-08', category: 'health', label: 'Pharmacy', amount: 38.5 },
  { date: '2026-11-09', category: 'personal', label: 'Haircut', amount: 45.0 },
  { date: '2026-11-10', category: 'transport', label: 'Fuel', amount: 52.75 },
  { date: '2026-11-10', category: 'utilities', label: 'Electricity', amount: 118.0 },
  { date: '2026-11-11', category: 'groceries', label: 'Market shop', amount: 165.2 },
  { date: '2026-11-12', category: 'utilities', label: 'Water', amount: 64.0 },
  { date: '2026-11-13', category: 'health', label: 'Dental check', amount: 86.0 },
  { date: '2026-11-14', category: 'transport', label: 'Parking & tolls', amount: 96.4 },
  { date: '2026-11-14', category: 'fun', label: 'Board games', amount: 68.5 },
  { date: '2026-11-15', category: 'groceries', label: 'Weekly shop', amount: 87.1 },
  { date: '2026-11-15', category: 'insurance', label: 'Home & auto insurance', amount: 260.0 },
  { date: '2026-11-16', category: 'personal', label: 'Clothing', amount: 98.0 },
  { date: '2026-11-17', category: 'transport', label: 'Fuel', amount: 44.1 },
  { date: '2026-11-18', category: 'utilities', label: 'Phone', amount: 47.0 },
  { date: '2026-11-19', category: 'health', label: 'Doctor visit', amount: 40.5 },
  { date: '2026-11-20', category: 'fun', label: 'Streaming', amount: 15.99 },
  { date: '2026-11-21', category: 'groceries', label: 'Market shop', amount: 124.6 },
  { date: '2026-11-21', category: 'fun', label: 'Family dinner out', amount: 121.51 },
  { date: '2026-11-22', category: 'transport', label: 'Rideshare', amount: 115.55 },
  { date: '2026-11-23', category: 'personal', label: 'Books', amount: 71.0 },
  { date: '2026-11-25', category: 'groceries', label: 'Weekly shop', amount: 67.35 },
  // October 2026 — 22 rows, spending $4,695, for the month filter and trend.
  { date: '2026-10-01', category: 'housing', label: 'Rent', amount: 1850.0 },
  { date: '2026-10-02', category: 'transport', label: 'Fuel', amount: 61.2 },
  { date: '2026-10-03', category: 'groceries', label: 'Weekly shop', amount: 210.4 },
  { date: '2026-10-05', category: 'transport', label: 'Metro pass', amount: 85.0 },
  { date: '2026-10-05', category: 'childcare', label: 'After-school club', amount: 420.0 },
  { date: '2026-10-05', category: 'childcare', label: 'Nursery', amount: 230.0 },
  { date: '2026-10-06', category: 'utilities', label: 'Internet', amount: 69.0 },
  { date: '2026-10-07', category: 'health', label: 'Pharmacy', amount: 42.0 },
  { date: '2026-10-08', category: 'utilities', label: 'Electricity', amount: 124.0 },
  { date: '2026-10-09', category: 'transport', label: 'Fuel', amount: 58.4 },
  { date: '2026-10-10', category: 'groceries', label: 'Weekly shop', amount: 188.75 },
  { date: '2026-10-11', category: 'utilities', label: 'Water', amount: 68.0 },
  { date: '2026-10-12', category: 'fun', label: 'Cinema night', amount: 38.0 },
  { date: '2026-10-14', category: 'utilities', label: 'Phone', amount: 61.0 },
  { date: '2026-10-15', category: 'insurance', label: 'Home & auto insurance', amount: 260.0 },
  { date: '2026-10-17', category: 'groceries', label: 'Weekly shop', amount: 162.3 },
  { date: '2026-10-19', category: 'health', label: 'Dentist', amount: 100.0 },
  { date: '2026-10-20', category: 'transport', label: 'Car service & tyres', amount: 263.4 },
  { date: '2026-10-21', category: 'fun', label: 'Restaurant dinner', amount: 153.0 },
  { date: '2026-10-24', category: 'groceries', label: 'Weekly shop', amount: 150.55 },
  { date: '2026-10-26', category: 'personal', label: 'Haircut', amount: 45.0 },
  { date: '2026-10-28', category: 'personal', label: 'Clothing', amount: 55.0 },
];

// Bills due in November. Paid ones match transactions above; the last three
// are still ahead as of 26 November, so the reminders on this page matter.
export const BILLS = [
  { id: 'rent', label: 'Rent', amount: 1850.0, day: 1, category: 'housing', paid: true, remind: true },
  { id: 'internet', label: 'Internet', amount: 69.0, day: 3, category: 'utilities', paid: true, remind: true },
  { id: 'childcare', label: 'Childcare & school', amount: 650.0, day: 5, category: 'childcare', paid: true, remind: true },
  { id: 'electricity', label: 'Electricity', amount: 118.0, day: 10, category: 'utilities', paid: true, remind: true },
  { id: 'water', label: 'Water', amount: 64.0, day: 12, category: 'utilities', paid: true, remind: true },
  { id: 'insurance', label: 'Home & auto insurance', amount: 260.0, day: 15, category: 'insurance', paid: true, remind: true },
  { id: 'phone', label: 'Phone', amount: 47.0, day: 18, category: 'utilities', paid: true, remind: true },
  { id: 'streaming', label: 'Streaming', amount: 15.99, day: 20, category: 'fun', paid: true, remind: false },
  { id: 'credit-card', label: 'Credit card', amount: 210.0, day: 27, category: 'utilities', paid: false, remind: true },
  { id: 'gym', label: 'Gym membership', amount: 35.0, day: 28, category: 'health', paid: false, remind: true },
  { id: 'savings', label: 'Savings transfer', amount: 1530.0, day: 30, category: 'savings', paid: false, remind: true },
];

export const TIPS = [
  { title: 'Fun is $28 over budget', body: 'November fun spending is $248 against a $220 budget. One dinner out ($121.51) is most of it — a home movie night next week brings December back in line.' },
  { title: 'Groceries are $35 under', body: 'Weekly shops came in at $685 of the $720 budget. The $35 saved covers the fun overspend and still leaves room.' },
  { title: 'Savings rate is 23.9%', body: '$1,530 of $6,400 income goes to savings. At this rate the $9,000 emergency fund is full in about 2 months.' },
  { title: 'October was cheaper overall', body: 'October spending was $4,695 against November’s $4,812 — the difference is one car service ($263.40) in October and one rideshare-heavy week in November.' },
];
