// Custom Dropdown for profile

//Custom Dropdown for timeline
var timelineDropdown = document.querySelector("#_timeline_drop");
var timelineDropShowBtn = document.querySelector("#_timeline_show_drop_btn");
var isDropTimelineShow = false;
console.log(isDropTimelineShow);

timelineDropShowBtn.addEventListener("click", function () {
  isDropTimelineShow = !isDropTimelineShow;
  console.log(isDropTimelineShow);
  if (isDropTimelineShow) {
    timelineDropdown.classList.add("show");
    console.log("shown");
  } else {
    timelineDropdown.classList.remove("show");
    console.log("hidden");
  }
});
//Custom Dropdown for timeline
