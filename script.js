document.addEventListener("DOMContentLoaded", () => {

  const emojiBoxes = document.querySelectorAll(".box");

  emojiBoxes.forEach(box => {
    box.style.cursor = "pointer";

    box.addEventListener("click", () => {

      const emoji = box.innerText.split(" ")[0];

      // COPY (fallback method - guaranteed)
      const textarea = document.createElement("textarea");
      textarea.value = emoji;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);

      showToast("Copied: " + emoji);

      const link = box.getAttribute("data-link");
      if (link) {
        setTimeout(() => {
          window.location.href = link;
        }, 300);
      }
    });
  });

  function showToast(message) {
    let toast = document.getElementById("emoji-toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.id = "emoji-toast";

      Object.assign(toast.style, {
        position: "fixed",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        background: "#333",
        color: "#fff",
        padding: "10px 20px",
        borderRadius: "8px",
        zIndex: "9999",
        display: "none"
      });

      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.display = "block";

    setTimeout(() => {
      toast.style.display = "none";
    }, 1500);
  }

});
