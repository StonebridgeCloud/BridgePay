const responseElement = document.getElementById('response');

const postJson = async (path, payload) => {
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return response.json();
};

const showResult = (result) => {
  responseElement.textContent = JSON.stringify(result, null, 2);
};

const handleForm = (form, callback) => {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const payload = {}

    Object.entries(data).forEach(([key, value]) => {
      if (value !== '') {
        payload[key] = value;
      }
    });

    try {
      const result = await callback(payload);
      showResult(result);
    } catch (error) {
      showResult({ error: error.message });
    }
  });
};

const userForm = document.getElementById('userForm');
const kycForm = document.getElementById('kycForm');
const walletForm = document.getElementById('walletForm');
const depositForm = document.getElementById('depositForm');
const transferForm = document.getElementById('transferForm');
const quoteForm = document.getElementById('quoteForm');

handleForm(userForm, async (payload) => {
  return postJson('/api/users', payload);
});

handleForm(kycForm, async (payload) => {
  return postJson('/api/kyc/verify', payload);
});

handleForm(walletForm, async (payload) => {
  return postJson('/api/wallets', payload);
});

handleForm(depositForm, async (payload) => {
  return postJson(`/api/wallets/${payload.walletId}/deposit`, { amount: Number(payload.amount) });
});

handleForm(transferForm, async (payload) => {
  const transfer = {
    fromWalletId: payload.fromWalletId,
    amount: Number(payload.amount),
    currency: payload.currency,
    note: payload.note
  };

  if (payload.toWalletId) {
    transfer.toWalletId = payload.toWalletId;
  }

  if (payload.toExternalAccount) {
    transfer.toExternal = {
      account: payload.toExternalAccount,
      bank: payload.toExternalBank,
      country: payload.toExternalCountry,
      currency: payload.currency
    };
  }

  if (payload.convertToCurrency) {
    transfer.convertToCurrency = payload.convertToCurrency;
  }

  return postJson('/api/transfers', transfer);
});

handleForm(quoteForm, async (payload) => {
  const url = `/api/exchange?from=${payload.from}&to=${payload.to}&amount=${payload.amount}`;
  const response = await fetch(url);
  return response.json();
});
