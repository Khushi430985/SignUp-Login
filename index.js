function signup(userName) {
    let users = ["khushi", "riya", "neha"]; // sample usernames

    if (users.includes(userName)) {
        return "User Already Registered, please Login";
    } else {
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}

console.log(signup("khushi")); 
console.log(signup("anjali"));

function login(userName, password) {
    let users = ["khushi", "riya", "neha"];  // same users array
    let correctPassword = "Emp@123";

    if (!users.includes(userName)) {
        return "User Not Found, Please Signup";
    }

    if (password !== correctPassword) {
        return "Wrong Password...";
    }

    return "Login Successful...";
}

console.log(login("khushi", "Emp@123"));
console.log(login("riya", "wrong"));
console.log(login("unknown", "Emp@123"));