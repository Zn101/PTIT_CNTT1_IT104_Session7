var UserStatus;
(function (UserStatus) {
    UserStatus["Active"] = "ACTIVE";
    UserStatus["Banned"] = "BANNED";
})(UserStatus || (UserStatus = {}));
class Account {
    constructor(accountNumber, balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = UserStatus.Active;
    }
    deposit(balance) {
        this.balance += balance;
        this.history.push(`+${balance}`);
    }
    withdraw(balance) {
        if (this.balance === 0) {
            console.log("0 in balance");
        }
        else {
            this.history.push(`-${balance}`);
            this.balance -= balance;
        }
    }
    showHistory() {
        for (let hisoryItem of this.history) {
            console.log(hisoryItem);
        }
    }
}
class CheckingAccount extends Account {
    constructor(accountNumber, balance, overdraftLimit) {
        super(accountNumber, balance);
        this.history = [];
        this.status = UserStatus.Active;
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(balance) {
        if (this.balance - balance < -this.overdraftLimit) {
            console.log("Withdrawal denied: exceeds overdraft limit");
        }
        else {
            this.balance -= balance;
            this.history.push(`-${balance}`);
            console.log(`Withdrawn: ${balance}, New balance: ${this.balance}`);
        }
    }
}
const checkingAccount = new CheckingAccount("1", 1000, 10000);
checkingAccount.deposit(1000);
checkingAccount.withdraw(10000);
checkingAccount.showHistory();
export {};
