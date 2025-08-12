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

    withdraw(): void {
        if (this.balance === 0) {
            console.log("0 in balance");
        } else {
            this.history.push(`-${this.balance}`);
            this.balance = 0;
        }
    }

    showHistory(): void {
        for (let hisoryItem of this.history) {
            console.log(hisoryItem);
        }
    }
}

class SavingAccount extends Account {
    interestRate: number;
    constructor(accountNumber: string, balance: number, interestRate: number) {
        super(accountNumber, balance);
        this.history = [];
        this.status = UserStatus.Active;
        this.interestRate = interestRate
    }
}

const savingAccount = new SavingAccount("1", 1000, 0.1);
savingAccount.deposit(100000);
savingAccount.withdraw();
savingAccount.showHistory;