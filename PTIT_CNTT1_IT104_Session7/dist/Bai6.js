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
class Admin extends Account {
    constructor(id, userName, password, role) {
        super(id, userName, password, role);
    }
    banUser(userId, users) {
        const user = users.find(u => u.id === userId);
        if (user) {
            user.status = UserStatus.Banned;
        }
        else {
            console.log("Cant find User");
        }
    }
}
const users = [];
const user = new userAcc("1", "Nguyen A", "123", "Role");
users.push(user);
const admin = new Admin("2", "Nguyen B", "321", "Admin");
admin.banUser("1", users);
user.login();
export {};
