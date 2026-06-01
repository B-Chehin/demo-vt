const response = await fetch('https://veritrandemo.dev/api/embed/token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ "partnerId": "partner-external-app", "partnerSecret": "external-app-secret-key-67890", "cif": "session-123", "accountId": "N/A", "accountType": "D", "widget": "visa-capture", "expiresIn": "30m" }),
});

const data = await response.json();
console.log(data);