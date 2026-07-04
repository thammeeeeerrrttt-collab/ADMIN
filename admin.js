function addCourse() {
const title = document.getElementById("title").value;
const desc = document.getElementById("desc").value;

if (!title || !desc) {
alert("يرجى إدخال جميع البيانات");
return;
}

const list = document.getElementById("list");

const card = document.createElement("div");
card.className = "course-card";

card.innerHTML = `
<h3>${title}</h3>
<p>${desc}</p>
<button class="course-btn" onclick="this.parentElement.remove()">حذف</button>
`;

list.appendChild(card);

// clear inputs
document.getElementById("title").value = "";
document.getElementById("desc").value = "";
}