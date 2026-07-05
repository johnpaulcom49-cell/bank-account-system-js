function generateAccountNumber() {
  let number = "";
  for (let i = 0; i < 10; i++) {
    number += Math.floor(Math.random() * 10);
  }
  return number;
}

class Account {
  constructor(name, type, balance = 0) {
    if (type !== "Savings" && type !== "Current") {
      throw new Error("Invalid account type");
    }

    this.name = name;
    this.accountNumber = generateAccountNumber();
    this.type = type;
    this.balance = balance;

    this.status = "active";
    this.frozen = false;
  }

  checkStatus() {
    return this.status === "active" ? "Active" : "Non Active";
  }

  deposit(amount) {
    if (this.status !== "active") {
      console.log("Account is not active");
      return;
    }
    if (this.frozen) {
      console.log("Account is frozen");
      return;
    }
    if (amount <= 0) {
      console.log("Deposit amount must be greater than zero");
      return;
    }

    this.balance += amount;
    console.log(`Deposit Successful. New Balance: ${this.balance}`);
  }

  withdraw(amount) {
    if (this.status !== "active") {
      console.log("Account is not active");
      return;
    }
    if (this.frozen) {
      console.log("Account is frozen");
      return;
    }
    if (amount > this.balance) {
      console.log("Insufficient Balance");
      return;
    }

    this.balance -= amount;
    console.log("Sufficient Balance");
    console.log("Withdrawal Successful");
  }

  transfer(amount, receiverAccount) {
    if (this.status !== "active" || receiverAccount.status !== "active") {
      console.log("Both accounts must be active");
      return;
    }
    if (this.frozen || receiverAccount.frozen) {
      console.log("Both accounts must be unfrozen");
      return;
    }
    if (amount > this.balance) {
      console.log("Insufficient Balance");
      console.log("Failed Transfer");
      return;
    }

    this.balance -= amount;
    receiverAccount.balance += amount;
    console.log("Sufficient Balance");
    console.log("Transfer Successful");
  }
}

class Bank {
  constructor() {
    this.accounts = [];
    this.activationRequests = [];
  }

  addAccount(name, type, balance = 0) {
    const account = new Account(name, type, balance);
    this.accounts.push(account);
    return account;
  }

  findAccount(accountNumber) {
    return this.accounts.find((acc) => acc.accountNumber === accountNumber);
  }

  freezeAccount(accountNumber) {
    const account = this.findAccount(accountNumber);
    if (!account) return console.log("Account not found");
    account.frozen = true;
    console.log(`Account ${accountNumber} has been frozen`);
  }

  unfreezeAccount(accountNumber) {
    const account = this.findAccount(accountNumber);
    if (!account) return console.log("Account not found");
    account.frozen = false;
    console.log(`Account ${accountNumber} has been unfrozen`);
  }

  deactivateAccount(accountNumber) {
    const account = this.findAccount(accountNumber);
    if (!account) return console.log("Account not found");
    account.status = "inactive";
    console.log(`Account ${accountNumber} has been deactivated`);
  }

  activateAccount(accountNumber) {
    const requestIndex = this.activationRequests.indexOf(accountNumber);
    if (requestIndex === -1) {
      console.log("No activation request found for this account");
      return;
    }

    const account = this.findAccount(accountNumber);
    account.status = "active";

    this.activationRequests.splice(requestIndex, 1);
    console.log(`Account ${accountNumber} has been activated`);
  }

  receiveActivationRequest(accountNumber) {
    if (!this.activationRequests.includes(accountNumber)) {
      this.activationRequests.push(accountNumber);
      console.log(`Activation requested for account ${accountNumber}`);
    }
  }
}

class Customer {
  constructor(name, account) {
    this.name = name;
    this.account = account;
  }

  deposit(amount) {
    this.account.deposit(amount);
  }

  withdraw(amount) {
    this.account.withdraw(amount);
  }

  transfer(amount, receiverAccount) {
    this.account.transfer(amount, receiverAccount);
  }

  deactivateAccount() {
    this.account.status = "inactive";
    console.log("Your account has been deactivated");
  }

  requestActivation(bank) {
    bank.receiveActivationRequest(this.account.accountNumber);
  }

  checkStatus() {
    return this.account.checkStatus();
  }
}

const bank = new Bank();

const acc1 = bank.addAccount("johnpaul", "Savings", 5000);
const acc2 = bank.addAccount("daniel", "Current", 2000);

const johnpaul = new Customer("johnpaul", acc1);
const ada = new Customer("daniel", acc2);

console.log("--- Deposit ---");
johnpaul.deposit(1000);

console.log("--- Withdraw ---");
johnpaul.withdraw(500);

console.log("--- Transfer ---");
johnpaul.transfer(2000, acc2);

console.log("--- Freeze then try deposit ---");
bank.freezeAccount(acc1.accountNumber);
johnpaul.deposit(100);

console.log("--- Unfreeze then deposit ---");
bank.unfreezeAccount(acc1.accountNumber);
johnapul.deposit(100);

console.log("--- Deactivate + request activation ---");
johnpaul.deactivateAccount();
console.log(johnpaul.checkStatus());
johnpaul.requestActivation(bank);
bank.activateAccount(acc1.accountNumber);
console.log(johnpaul.checkStatus());