#!/usr/bin/env node

// tip - Tip calculator
// Usage: tip <amount> [percent]

const args = process.argv.slice(2);

if (!args[0] || args.includes('--help')) {
  console.log(`tip 💰 - Tip calculator

Usage: tip <amount> [percent]

Examples:
  tip 50       # 15% tip on $50
  tip 50 20    # 20% tip on $50
`);
  process.exit(0);
}

const amount = parseFloat(args[0]);
const percent = parseFloat(args[1]) || 15;

if (isNaN(amount)) {
  console.log('Invalid amount');
  process.exit(1);
}

const tip = amount * (percent / 100);
const total = amount + tip;

console.log(`
💰 Bill: $${amount.toFixed(2)}
📊 Tip (${percent}%): $${tip.toFixed(2)}
💵 Total: $${total.toFixed(2)}
`);