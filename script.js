function greetUser() {
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;
  let result = document.getElementById("result");

  if (name === "" || age === "") {
    result.textContent = "Please fill in all fields.";
    return;
  }

  if (age >= 18) {
    result.textContent = "Hello " + name + ", you are an adult.";
  } else {
    result.textContent = "Hello " + name + ", you are still a baby.";
  }
}
