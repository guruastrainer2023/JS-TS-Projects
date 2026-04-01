function displayDetails(id, name, email) {
    console.log("ID : " + id);
    console.log("NAME : " + name);
    if (email != undefined) {
        console.log("EMAIL : " + email);
    }
}
displayDetails(1050, "John");
displayDetails(1051, "Reshmi", "Reshmi@gmail.com");
