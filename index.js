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