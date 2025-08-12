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
    withdraw() {
        if (this.balance === 0) {
            console.log("0 in balance");
        }
        else {
            this.history.push(`-${this.balance}`);
            this.balance = 0;
        }
    }
    showHistory() {
        for (let hisoryItem of this.history) {
            console.log(hisoryItem);
        }
    }
}
class SavingAccount extends Account {
    constructor(accountNumber, balance, interestRate) {
        super(accountNumber, balance);
        this.history = [];
        this.status = UserStatus.Active;
        this.interestRate = interestRate;
    }
}
const savingAccount = new SavingAccount("1", 1000, 0.1);
savingAccount.deposit(100000);
savingAccount.withdraw();
savingAccount.showHistory;
export {};
