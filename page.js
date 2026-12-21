"use strict";
const copy = document.getElementById("copy");
const label = copy.querySelector("span");
const address = document.getElementById("address");
const pageURL = new URL("./", window.location.href).href;
let resetTimer;
copy.hidden = false;
copy.addEventListener("click", async () => {
  clearTimeout(resetTimer);
  try {
    await navigator.clipboard.writeText(pageURL);
    label.textContent = "복사 완료";
    resetTimer = setTimeout(() => { label.textContent = "GitHub 주소 복사"; }, 2200);
  } catch {
    address.value = pageURL;
    address.hidden = false;
    copy.hidden = true;
    address.focus();
    address.select();
  }
});
address.addEventListener("blur", () => {
  address.hidden = true;
  copy.hidden = false;
});
