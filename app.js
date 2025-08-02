

function showRegisterForm() {
  const container = document.getElementById("formContainer");
  container.innerHTML = `
    <form id="registerForm" onsubmit="saveLocalStorage(event)">
      <div class="mb-3">
        <input type="text" class="form-control" placeholder="Full Name" required autocomplete="name">
      </div>
      <div class="mb-3">
        <input type="email" class="form-control" id="registerEmail" placeholder="Email" required autocomplete="email">
      </div>
      <div class="mb-3">
        <input type="password" class="form-control" id="registerPassword" placeholder="New Password" required autocomplete="new-password">
      </div>
      <div class="d-grid mb-3">
        <button type="submit" class="btn btn-success btn-lg">Register</button>
      </div>
      <div class="text-center">
        <button onclick="showLoginForm()" type="button" class="btn btn-link">Already have an account? Log in</button>
      </div>
    </form>
  `;
}

function saveLocalStorage(event) {
  event.preventDefault();

  let regisEmail = document.getElementById("registerEmail").value;
  let registerPassword = document.getElementById("registerPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let newUsers = {
    email: regisEmail,
    password: registerPassword
  };

  users.push(newUsers);
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registered successfully!");
  showLoginForm();
}



  function showLoginForm() {
    const container = document.getElementById("formContainer");
    container.innerHTML = `
      <form id="loginForm" onsubmit="loginForm(event)">
        <div class="mb-4">
          <input id="login_Email" type="email" class="form-control form-control-lg" placeholder="Email or Phone Number" required autocomplete="email">
        </div>
        <div class="mb-3">
          <input id="login_Password" type="password" class="form-control form-control-lg" placeholder="Password" required autocomplete="current-password">
        </div>
        <div class="d-grid">
          <button type="submit" class="btn btn-primary login-btn btn-lg">Log In</button>
        </div>
        <div class="text-center mt-3">
          <a href="#" class="text-decoration-none">Forgotten password?</a>
        </div>
        <hr>
        <div class="d-grid">
          <button onclick="showRegisterForm()" type="button" class="btn create-btn btn-lg">Create New Account</button>
        </div>
      </form>
    `;
  }


  function loginForm(event) {
  event.preventDefault();

  let logEmail = document.getElementById("login_Email").value;
  let logpass = document.getElementById("login_Password").value;

  let userss = JSON.parse(localStorage.getItem("users")) || [];

  // ✅ Match email AND password
  let usersFound = userss.find(user => user.email === logEmail && user.password === logpass);

  if (usersFound) {
    window.location.href = "Facebook.html";
  } else {
    alert("Invalid email or password.");
  }
}


function showFace(){
  let showFace = document.getElementById("facebook")
  showFace.innerHTML = `    <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4 sticky-top">
      <a class="navbar-brand fw-bold text-primary" href="#">facebook</a>
      <form class="d-none d-md-flex ms-4 w-25">
        <input class="form-control" type="search" placeholder="Search Facebook">
      </form>
      <div class="ms-auto d-flex align-items-center gap-3">
        <img src="https://via.placeholder.com/40" class="rounded-circle" alt="profile" />
        <span class="fw-semibold">User</span>
        <i class="bi bi-bell fs-5"></i>
        <i class="bi bi-chat fs-5"></i>
      </div>
    </nav>

    <div class="container-fluid mt-3">
      <div class="row">
        <!-- Left Sidebar -->
        <div class="col-md-3 sidebar">
          <div class="list-group mb-4">
            <a href="#" class="list-group-item list-group-item-action">Friends</a>
            <a href="#" class="list-group-item list-group-item-action">Groups</a>
            <a href="#" class="list-group-item list-group-item-action">Marketplace</a>
            <a href="#" class="list-group-item list-group-item-action">Watch</a>
            <a href="#" class="list-group-item list-group-item-action">Memories</a>
          </div>
        </div>

        <!-- Center Feed -->
        <div class="col-md-6">
          <!-- Post Status -->
          <div class="post-box mb-3">
            <textarea class="form-control" rows="2" placeholder="What's on your mind?"></textarea>
            <div class="text-end mt-2">
              <button class="btn btn-primary">Post</button>
            </div>
          </div>

          <!-- Stories -->
          <div class="story d-flex gap-3 overflow-auto">
            <div><img src="https://via.placeholder.com/80" class="rounded" /><p class="small text-center">You</p></div>
            <div><img src="https://via.placeholder.com/80" class="rounded" /><p class="small text-center">Ali</p></div>
            <div><img src="https://via.placeholder.com/80" class="rounded" /><p class="small text-center">Sara</p></div>
          </div>

          <!-- Posts -->
          <div class="post-box">
            <div class="d-flex align-items-center mb-2">
              <img src="https://via.placeholder.com/40" class="rounded-circle me-2" />
              <div>
                <strong>John Doe</strong><br>
                <small>2 hrs ago</small>
              </div>
            </div>
            <p>This is a sample post like Facebook.</p>
            <img src="https://via.placeholder.com/500x300" class="img-fluid rounded" />
            <div class="mt-2 d-flex justify-content-between">
              <button class="btn btn-light btn-sm">Like</button>
              <button class="btn btn-light btn-sm">Comment</button>
              <button class="btn btn-light btn-sm">Share</button>
            </div>
          </div>
        </div>

        <!-- Right Sidebar -->
        <div class="col-md-3 sidebar">
          <div class="contact-box mb-3">
            <h6>Contacts</h6>
            <p class="mb-1">🟢 Ali</p>
            <p class="mb-1">🟢 Zainab</p>
            <p class="mb-1">🟢 Asad</p>
          </div>

          <div class="contact-box">
            <h6>Sponsored</h6>
            <img src="https://via.placeholder.com/150x100" class="img-fluid mb-2" />
            <p class="small">Ad for an online course.</p>
          </div>
        </div>
      </div>
    </div>
  `
}

