const accounts = [];

function createAccount() {
  const accountName = document.getElementById("accountName").value;
  const initialBalance = parseFloat(document.getElementById("initialBalance").value);

  if (accountName && !isNaN(initialBalance) && initialBalance >= 10) {
    accounts.push({ name: accountName, balance: initialBalance });
    const accountSelect = document.getElementById("accountSelect");
    const option = document.createElement("option");
    option.text = accountName;
    accountSelect.add(option);
    document.getElementById("output").innerText = `Account "${accountName}" created with initial balance $${initialBalance}.`;
  } else {
    document.getElementById("output").innerText = "Apologies, but your account cannot have less than $10.";
  }
}

function deposit() {
  const accountName = document.getElementById("accountSelect").value;
  const amount = parseFloat(document.getElementById("amount").value);

  if (amount >= 100) {
    const account = accounts.find(acc => acc.name === accountName);

    if (account) {
      account.balance += amount;
      document.getElementById("output").innerText = `Deposited $${amount} into account "${accountName}".`;
    } else {
      document.getElementById("output").innerText = `Account "${accountName}" not found.`;
    }
  } else {
    document.getElementById("output").innerText = "Error: Minimum deposit amount is $10.";
  }
}

function withdraw() {
  const accountName = document.getElementById("accountSelect").value;
  const amount = parseFloat(document.getElementById("amount").value);

  if (amount >= 10) {
    const account = accounts.find(acc => acc.name === accountName);

    if (account) {
      if (amount <= account.balance) {
        account.balance -= amount;
        document.getElementById("output").innerText = `Withdrawn $${amount} from account "${accountName}".`;
      } else {
        document.getElementById("output").innerText = "Insufficient balance.";
      }
    } else {
      document.getElementById("output").innerText = `Account "${accountName}" not found.`;
    }
  } else {
    document.getElementById("output").innerText = "Error: Minimum withdrawal amount is $10.";
  }
}

function checkBalance() {
  const accountName = document.getElementById("accountSelect").value;
  const account = accounts.find(acc => acc.name === accountName);

  if (account) {
    document.getElementById("output").innerText = `Account "${accountName}" balance: $${account.balance}.`;
  } else {
    document.getElementById("output").innerText = `Account "${accountName}" not found.`;
  }
}