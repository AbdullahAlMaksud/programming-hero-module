function loadPost() {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response) => response.json())
    .then((data) => displayPost(data));
}

function displayPost(posts) {
  const postContainer = document.getElementById("post-container");
  for (const post of posts) {
    const postDiv = document.createElement("div");
    postDiv.innerHTML = `
            <h4>User-${post.userId}/${post.id}</h4>
            <h5>Post: ${post.body}</h5>
            <p>${post.body}</p>
        `;
    postDiv.classList.add("post");
    postContainer.appendChild(postDiv);
    console.log(post);
  }
}

loadPost();
