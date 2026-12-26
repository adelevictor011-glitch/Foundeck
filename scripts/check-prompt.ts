// Run: node --experimental-strip-types scripts/check-prompt.ts
import assert from 'node:assert/strict';
import { PROMPT_CATEGORIES, isLockedOption, checkAccess, buildPrompt, FREE_SELECTION_LIMIT } from '../lib/prompt.ts';

const base = { niche: 'Fashion', audience: 'Lagos women', customOptions: {}, promptStyle: 'Standard', generationMode: 'Final' };

// Locks are fixed: first 3 options of each Pro category are free, the rest are locked; free categories never lock.
for (const c of PROMPT_CATEGORIES) c.options.forEach((o, i) => assert.equal(isLockedOption(o.id), c.isPremium && i >= 3, o.id));

const locked = PROMPT_CATEGORIES.find(c => c.isPremium)!.options[3].id;
const free = PROMPT_CATEGORIES.find(c => !c.isPremium)!.options.map(o => o.id);

assert.equal(checkAccess({ ...base, selectedIds: [free[0]] }, false), null);
assert.ok(checkAccess({ ...base, selectedIds: [locked] }, false), 'free user blocked from locked option');
assert.equal(checkAccess({ ...base, selectedIds: [locked] }, true), null, 'Pro user allowed');
const ten = PROMPT_CATEGORIES.flatMap(c => c.options).filter(o => !isLockedOption(o.id)).slice(0, FREE_SELECTION_LIMIT + 1).map(o => o.id);
assert.ok(checkAccess({ ...base, selectedIds: ten }, false), 'free user blocked past the limit');
assert.equal(checkAccess({ ...base, selectedIds: ten.slice(0, FREE_SELECTION_LIMIT) }, false), null);

const p = buildPrompt({ ...base, selectedIds: [free[0]], customOptions: { [PROMPT_CATEGORIES[0].id]: [{ id: 'custom-1', label: 'My own ask' }] } });
assert.ok(p.includes(PROMPT_CATEGORIES[0].options[0].label));
assert.ok(!p.includes('My own ask'), 'unselected custom option left out');
console.log('prompt checks passed');
