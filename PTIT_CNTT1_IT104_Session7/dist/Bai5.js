class Account {
    constructor(id, userName, password, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    login() {
        this.isLogin = true;
    }
    logout() {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Da dang xuat thanh cong");
        }
    }
}
var UserStatus;
(function (UserStatus) {
    UserStatus["Active"] = "ACTIVE";
    UserStatus["Banned"] = "BANNED";
})(UserStatus || (UserStatus = {}));
class userAcc extends Account {
    constructor(id, userName, password, role) {
        super(id, userName, password, role);
        this.isLogin = false;
        this.status = UserStatus.Active;
    }
    login() {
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
export {};
