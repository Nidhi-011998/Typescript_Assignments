function checkLogin(enteredUsername: string, enteredPassword: string): void {
  const correctUsername: string = "admin";
  const correctPassword: string = "12345";

  if (enteredUsername === correctUsername && enteredPassword === correctPassword) {
    console.log("Login Successful!");
  } else {
    console.log("Invalid Username or Password.");
  }
}


checkLogin("admin", "12345");   
checkLogin("admin", "wrong");