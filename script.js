document.getElementById("kontakForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Mencegah form reload
  document.getElementById("pesanSukses").style.display = "block";
  setTimeout(() => {
    document.getElementById("pesanSukses").style.display = "none";
    this.reset();
  }, 3000);
});

function toggleChat() {
  var box = document.getElementById("chatBox");
  box.style.display = box.style.display === "none" ? "block" : "none";
}

document.getElementById("loadMore").addEventListener("click", function () {
  document.querySelectorAll(".gallery-item.hidden").forEach((item) => {
    document.querySelectorAll(".hidden").forEach((item) => {
      item.classList.remove("hidden");
    });
  });
  this.style.display = "none"; // Sembunyikan tombol setelah klik
});

function openModal(imageSrc, captionText) {
  const modal = document.getElementById("imgModal");
  const modalImg = document.getElementById("modalImage");
  const caption = document.getElementById("modalCaption");

  modal.style.display = "block";
  modalImg.src = imageSrc;
  caption.innerText = captionText;
}

function closeModal() {
  document.getElementById("imgModal").style.display = "none";
}
