// In-memory storage
let jobSeekers = [];
let jobPosts = [];

// Switch screens
function showScreen(screen) {
  document.getElementById('home-screen').style.display = 'none';
  document.getElementById('jobseeker-screen').style.display = 'none';
  document.getElementById('employer-screen').style.display = 'none';

  document.getElementById(screen + '-screen').style.display = 'block';
}

// Submit job seeker
function submitJobSeeker() {
  let name = document.getElementById('js-name').value.trim();
  let skills = document.getElementById('js-skills').value.trim();

  if (!name || !skills) {
    document.getElementById('js-message').innerText = "Please fill in all fields.";
    return;
  }

  jobSeekers.push({ name, skills });
  document.getElementById('js-message').innerText = `Thank you, ${name}! Your profile has been added.`;

  document.getElementById('js-name').value = "";
  document.getElementById('js-skills').value = "";
}

// Submit employer job post
function submitJobPost() {
  let title = document.getElementById('emp-title').value.trim();
  let desc = document.getElementById('emp-desc').value.trim();

  if (!title || !desc) {
    document.getElementById('emp-message').innerText = "Please fill in all fields.";
    return;
  }

  jobPosts.push({ title, description: desc });
  document.getElementById('emp-message').innerText = `Job "${title}" has been posted.`;

  document.getElementById('emp-title').value = "";
  document.getElementById('emp-desc').value = "";
}

