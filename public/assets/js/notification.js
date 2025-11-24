// Custom Dropdown for notification
var notifyDropdown = document.querySelector("#_notify_drop");
var notifyDropShowBtn = document.querySelector("#_notify_btn");
var isDropShow1 = false;
console.log(isDropShow1);

notifyDropShowBtn.addEventListener("click", function () {
  isDropShow1 = !isDropShow1;
  console.log(isDropShow1);
  if (isDropShow1) {
    notifyDropdown.classList.add("show");
    console.log("shown");
  } else {
    notifyDropdown.classList.remove("show");
    console.log("hidden");
  }
});

// Custom Dropdown for notification
