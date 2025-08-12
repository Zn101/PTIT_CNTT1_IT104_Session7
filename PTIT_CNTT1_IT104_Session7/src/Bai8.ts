enum UserStatus {
    Active = "ACTIVE",
    Banned = "BANNED"
}

class Account {
    public accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: string;

    constructor(accountNumber: string, balance: number) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = UserStatus.Active;
    }

    deposit(balance: number): void {
        this.balance += balance;
        this.history.push(`+${balance}`)
    }

    withdraw(balance: number): void {
        if (this.balance === 0) {
            console.log("0 in balance");
        } else {
            this.history.push(`-${balance}`);
            this.balance -= balance;
        }
    }

    showHistory(): void {
        for (let hisoryItem of this.history) {
            console.log(hisoryItem);
        }
    }
}

class CheckingAccount extends Account {
    overdraftLimit: number;
    constructor(accountNumber: string, balance: number, overdraftLimit: number) {
        super(accountNumber, balance);
        this.history = [];
        this.status = UserStatus.Active;
        this.overdraftLimit = overdraftLimit;
    }

    withdraw(balance: number): void {
        if (this.balance - balance < -this.overdraftLimit) {
            console.log("Withdrawal denied: exceeds overdraft limit");
        } else {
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