const response = await fetch('https://veritrandemo.dev/api/embed/token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    partnerId: 'partner-demo',
    partnerSecret: 'demo-secret-key-12345',
    cif: 'CGA3669',
    accountId: '131482',
    accountType: 'D',       // "D" en vez de "DDA"
    widget: 'check-deposit',
    expiresIn: '15m'
  }),
});

const data = await response.json();
console.log(data);