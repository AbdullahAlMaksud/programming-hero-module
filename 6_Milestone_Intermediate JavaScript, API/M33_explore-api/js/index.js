function loadUsers2() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((userdata) => displayUser2(userdata));
}

function displayUser2(userdata) {
  for (const user of userdata) {
    console.log(user.email);
    const display = document.createElement("li");
    display.innerText = user.email;
    document.getElementById("display").appendChild(display);
  }
}

function deletePost() {
  fetch("https://jsonplaceholder.typicode.com/posts/1", {
    method: "DELETE",
  });
}

function patchAPost() {
  fetch("https://jsonplaceholder.typicode.com/posts/1", {
    method: "PATCH",
    body: JSON.stringify({
      title: "foo",
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then((response) => response.json())
    .then((json) => console.log(json));
}

function creatAPost() {
  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify({
      title: "foo",
      body: "bar",
      userId: 1,
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then((response) => response.json())
    .then((json) => console.log(json));
}
