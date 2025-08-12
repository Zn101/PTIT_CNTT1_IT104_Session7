class Account {
    id: string;
    userName: string;
    password: string;
    isLogin: boolean;
    role: string;
    constructor (id: string, userName: string, password: string, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    login(): void {
        this.isLogin = true;
    }
    logout(): void {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Da dang xuat thanh cong");
        }
    }
}

enum UserStatus {
    Active = "ACTIVE",
    Banned = "BANNED"
}

class userAcc extends Account {
    status: string;
    constructor(id: string, userName: string, password: string, role: string) {
        super(id, userName, password, role);
        this.isLogin = false;
        this.status = UserStatus.Active;
    }
    login(): void {
        if (this.status === UserStatus.Active) {
            this.isLogin = true;
        }
        else {
            console.log("Tai khoan da bi khoa");
        }
    }
}

const user = new userAcc("1", "Nguyen A", "123", "Role");
user.login();
