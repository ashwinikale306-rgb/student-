
let userFormControl = document.getElementById("userForm");
let usernameControl = document.getElementById("username");
let emailControl = document.getElementById("email");
let outputControl = document.getElementById("output");

// Save Data
userFormControl.addEventListener("submit", function (e) {

    e.preventDefault();

    let userObj = {
        username: usernameControl.value,
        email: emailControl.value
    };

    localStorage.setItem("userData", JSON.stringify(userObj));

    alert("Data Saved Successfully!");

    getData();

    userFormControl.reset();

});

// Get Data
function getData() {

    let data = localStorage.getItem("userData");

    if (data) {

        let userObj = JSON.parse(data);

        outputControl.innerHTML = `
            <div class="alert alert-success">
                <h4>User Details</h4>
                <p>Name: ${userObj.username}</p>
                <p>Email: ${userObj.email}</p>
            </div>
        `;

    }
    else {
        outputControl.innerHTML = "No Data Found!";
    }
}

// Remove Data
function removeData() {

    localStorage.removeItem("userData");

    outputControl.innerHTML = "Data Removed Successfully!";

}

// Clear All Data
function clearData() {

    localStorage.clear();

    outputControl.innerHTML = "All Local Storage Data Cleared!";

}
