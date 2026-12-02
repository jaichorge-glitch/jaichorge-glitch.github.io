document.addEventListener("DOMContentLoaded", () => {
  const copyButton = document.getElementById("copy-email-btn");
  const copyStatus = document.getElementById("copy-status");

  if (!copyButton || !copyStatus) return;

  copyButton.addEventListener("click", async () => {
    const email = copyButton.getAttribute("data-email");
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      copyStatus.textContent = "Email copied: " + email;
    } catch {
      copyStatus.textContent = "Email address: " + email;
    }

    window.setTimeout(() => {
      copyStatus.textContent = "";
    }, 3500);
  });
});
