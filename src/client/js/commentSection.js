const videoContainer = document.querySelector(".watch-container");
const form = document.getElementById("commentForm");
const commentsList = document.querySelector(".comments__list ul");

const addComment = (text, id, owner) => {
  const newComment = document.createElement("li");
  newComment.className = "comment";
  newComment.dataset.id = id;

  const commentData = document.createElement("div");
  commentData.className = "comment__data";

  if (owner.avatarUrl) {
    const avatar = document.createElement("img");
    avatar.className = "comment__avatar";
    avatar.src = `/${owner.avatarUrl}`;
    commentData.appendChild(avatar);
  }

  const commentInfo = document.createElement("div");
  commentInfo.className = "comment__info";

  const ownerLink = document.createElement("a");
  ownerLink.className = "comment__owner";
  ownerLink.href = `/users/${owner._id}`;
  ownerLink.innerText = owner.name;

  const commentText = document.createElement("span");
  commentText.className = "comment__text";
  commentText.innerText = text;

  const commentDate = document.createElement("span");
  commentDate.className = "comment__date";
  commentDate.innerText = new Date().toLocaleDateString("ko-KR");

  commentInfo.appendChild(ownerLink);
  commentInfo.appendChild(commentText);
  commentInfo.appendChild(commentDate);
  commentData.appendChild(commentInfo);
  newComment.appendChild(commentData);

  const deleteBtn = document.createElement("span");
  deleteBtn.className = "comment__delete";
  deleteBtn.innerText = "✕";
  newComment.appendChild(deleteBtn);

  commentsList.prepend(newComment);
};

const handleSubmit = async (event) => {
  event.preventDefault();
  const textarea = form.querySelector("textarea");
  const text = textarea.value.trim();
  if (text === "") return;
  const videoId = window.location.pathname.split("/videos/")[1];
  const response = await fetch(`/api/videos/${videoId}/comment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (response.status === 201) {
    textarea.value = "";
    const { newCommentId, owner } = await response.json();
    addComment(text, newCommentId, owner);
  }
};

const handleDelete = async (event) => {
  const target = event.target;
  if (!target.classList.contains("comment__delete")) return;
  const commentEl = target.closest(".comment");
  const commentId = commentEl.dataset.id;
  const response = await fetch(`/api/comments/${commentId}`, {
    method: "DELETE",
  });
  if (response.status === 200) {
    commentEl.remove();
  }
};

if (form) {
  form.addEventListener("submit", handleSubmit);
}
if (commentsList) {
  commentsList.addEventListener("click", handleDelete);
}
