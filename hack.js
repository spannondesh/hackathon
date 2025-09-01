window.open("https://www.example.com", "_blank");

function tutortab(url) {
  let title = document.getElementById("title").innerText;
  window.open(url, "http://127.0.0.1:5501/assignment.html").document.title = title;
}

function studenttab(url) {
  let title = document.getElementById("title").innerText;
  window.open(url, "http://127.0.0.1:5501/assignment.html").document.title = title;
}