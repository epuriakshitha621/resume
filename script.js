$(document).ready(function () {
  // Highlight active navigation link based on current page
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  $(".nav-link").each(function () {
    const href = $(this).attr("href");
    if (href === currentPage) {
      $(this).addClass("active");
    }
  });

  // Expand or collapse resume sections on heading click
  $(".toggle-heading").on("click", function () {
    $(this).next(".block-content").slideToggle(200);
  });

  // Print current page as PDF/paper
  $("#printBtn").on("click", function () {
    window.print();
  });
});
