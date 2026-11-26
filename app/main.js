// main.js — boots the site: the store, the router, and every control.
// State lives in localStorage under one key, so a reload keeps the user's
// own transactions, budgets and bill marks, while the example month loads
// fresh for a first-time visitor. Nothing is sent anywhere.

import { HOUSEHOLD, CATEGORIES, PLANNED_SAVINGS, TRANSACTIONS, BILLS } from './data.js';
import { render } from './views.js';

const STORE_KEY = 'lumbung-v1';

function loadStored() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
  } catch (e) {
    return {};
  }
}

function saveStored(patch) {
  const current = loadStored();
  localStorage.setItem(STORE_KEY, JSON.stringify(Object.assign(current, patch)));
}

let uid = 1000;
const store = {
  plannedSavings: PLANNED_SAVINGS,
  transactions: TRANSACTIONS.map((x) => Object.assign({ id: 'seed-' + (uid++) }, x)),
  bills: BILLS.map((b) => Object.assign({}, b)),
  budgets: {},
  monthTotals(ym) {
    const rows = this.transactions.filter((x) => x.date.startsWith(ym));
    const byCategory = {};
    let spent = 0;
    rows.forEach((x) => {
      byCategory[x.category] = (byCategory[x.category] || 0) + x.amount;
      spent += x.amount;
    });
    return { spent, count: rows.length, byCategory };
  },
  budgetFor(id) {
    if (this.budgets[id] != null) return this.budgets[id];
    const found = CATEGORIES.find((c) => c.id === id);
    return found ? found.budget : 0;
  },
};

function applyStored() {
  const saved = loadStored();
  if (Array.isArray(saved.added)) {
    saved.added.forEach((x) => store.transactions.push(Object.assign({ id: 'user-' + (uid++) }, x)));
  }
  if (Array.isArray(saved.deleted)) {
    store.transactions = store.transactions.filter((x) => saved.deleted.indexOf(x.id) === -1);
  }
  if (saved.budgets) store.budgets = saved.budgets;
  if (saved.bills) {
    store.bills.forEach((b) => {
      if (saved.bills[b.id]) Object.assign(b, saved.bills[b.id]);
    });
  }
}

const filters = { month: '2026-11', category: '' };
let editingId = null;
const view = document.getElementById('view');
const nav = document.getElementById('nav');

function route() {
  return (location.hash || '#/').replace(/^#\//, '').split('?')[0];
}

function draw() {
  const r = route();
  view.innerHTML = render(r, store, filters);
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('data-route') === r);
  });
}

function note(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

view.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === 'add-form') {
    const data = new FormData(form);
    const tx = {
      date: String(data.get('date')),
      label: String(data.get('label')).trim(),
      category: String(data.get('category')),
      amount: Math.round(Number(data.get('amount')) * 100) / 100,
    };
    if (!tx.label || !(tx.amount > 0) || !tx.date) return;
    const saved = loadStored();
    let msg;
    if (editingId) {
      // An edit is a delete of the old row plus an add of the new one, so a
      // reload replays it exactly the same way.
      store.transactions = store.transactions.filter((x) => x.id !== editingId);
      saved.deleted = (saved.deleted || []).concat([editingId]);
      msg = 'Saved changes to ' + tx.label + '. Totals updated everywhere.';
      editingId = null;
    } else {
      msg = 'Added ' + tx.label + ' — ' + tx.date + '. Totals updated everywhere.';
    }
    store.transactions.push(Object.assign({ id: 'user-' + (uid++) }, tx));
    saved.added = (saved.added || []).concat([tx]);
    saveStored(saved);
    draw();
    note('add-note', msg);
    const submitBtn = document.querySelector('#add-form button[type="submit"]');
    if (submitBtn) submitBtn.textContent = 'Add transaction';
  }
  if (form.id === 'budget-form') {
    const data = new FormData(form);
    const category = String(data.get('category'));
    const amount = Math.round(Number(data.get('amount')));
    if (!(amount >= 0)) return;
    store.budgets[category] = amount;
    saveStored({ budgets: store.budgets });
    draw();
    const found = CATEGORIES.find((c) => c.id === category);
    note('budget-note', 'Saved: ' + (found ? found.label : category) + ' budget is now $' + amount.toLocaleString('en-US') + ' a month.');
  }
  if (form.id === 'split-form') {
    const income = Number(new FormData(form).get('income')) || 0;
    const box = document.getElementById('split-result');
    if (box) {
      box.innerHTML = '<div>Needs (50%): <span class="big">$' + (income * 0.5).toLocaleString('en-US', { minimumFractionDigits: 2 }) + '</span></div>' +
        '<div>Wants (30%): <span class="big">$' + (income * 0.3).toLocaleString('en-US', { minimumFractionDigits: 2 }) + '</span></div>' +
        '<div>Savings (20%): <span class="big">$' + (income * 0.2).toLocaleString('en-US', { minimumFractionDigits: 2 }) + '</span></div>' +
        '<p class="muted">On $' + income.toLocaleString('en-US') + ' a month, aim to save $' + (income * 0.2).toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' before spending the rest.</p>';
    }
  }
  if (form.id === 'goal-form') {
    const data = new FormData(form);
    const target = Number(data.get('target')) || 0;
    const have = Number(data.get('have')) || 0;
    const months = Math.max(1, Number(data.get('months')) || 1);
    const perMonth = Math.max(0, (target - have) / months);
    const box = document.getElementById('goal-result');
    if (box) {
      box.innerHTML = '<div>Save each month: <span class="big">$' + perMonth.toLocaleString('en-US', { minimumFractionDigits: 2 }) + '</span></div>' +
        '<p class="muted">$' + Math.max(0, target - have).toLocaleString('en-US') + ' still to save, over ' + months + ' month' + (months > 1 ? 's' : '') + '.</p>';
    }
  }
});

view.addEventListener('change', (event) => {
  const el = event.target;
  if (el.getAttribute('data-filter')) {
    filters[el.getAttribute('data-filter')] = el.value;
    draw();
  }
});

view.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.getAttribute('data-action');
  const id = btn.getAttribute('data-id');
  if (action === 'edit-tx') {
    const tx = store.transactions.find((x) => x.id === id);
    if (!tx) return;
    editingId = id;
    const form = document.getElementById('add-form');
    if (form) {
      form.elements.date.value = tx.date;
      form.elements.amount.value = tx.amount;
      form.elements.label.value = tx.label;
      form.elements.category.value = tx.category;
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.textContent = 'Save changes';
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  if (action === 'delete-tx') {
    store.transactions = store.transactions.filter((x) => x.id !== id);
    const saved = loadStored();
    saved.deleted = (saved.deleted || []).concat([id]);
    saveStored(saved);
    draw();
  }
  if (action === 'toggle-bill') {
    const bill = store.bills.find((b) => b.id === id);
    if (!bill) return;
    bill.paid = !bill.paid;
    const saved = loadStored();
    saved.bills = saved.bills || {};
    saved.bills[id] = { paid: bill.paid, remind: bill.remind };
    saveStored(saved);
    draw();
  }
  if (action === 'toggle-remind') {
    const bill = store.bills.find((b) => b.id === id);
    if (!bill) return;
    bill.remind = !bill.remind;
    const saved = loadStored();
    saved.bills = saved.bills || {};
    saved.bills[id] = { paid: bill.paid, remind: bill.remind };
    saveStored(saved);
    draw();
  }
  if (action === 'reset-budgets') {
    store.budgets = {};
    saveStored({ budgets: {} });
    draw();
  }
});

applyStored();
window.addEventListener('hashchange', draw);
draw();
