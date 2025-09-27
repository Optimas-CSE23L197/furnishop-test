$(function () {
  let icon = $(".hambarger");
  let menuItems = $("#menuItem");
  let eachMenu = $("#menuItem li a");

  // nav menu toggler
  icon.on("click", function () {
    // toggle the menu
    menuItems.toggleClass("show-menu");

    // toggle the icon between bars and xmark
    let iconElement = $(this).find("i");
    iconElement.toggleClass("fa-bars fa-xmark");
  });

  // nav menu activee class fix
  eachMenu.on("click", function () {
    eachMenu.removeClass("activee");
    $(this).addClass("activee");
  });

  // sticky navbar
  $(window).on("scroll", function () {
    let navbar = $(".nav_bar");
    if ($(this).scrollTop() > 70) {
      navbar
        .addClass("sticky")
        .css("box-shadow", "0px 4px 8px rgba(0,0,0,0.2)");
    } else {
      navbar.removeClass("sticky").css("box-shadow", "none");
    }
  });

  // scroll to top
  let scrollBtn = $("#scroll-btn");
  $(window).on("scroll", function () {
    // page scroll
    let scrollTop = $(this).scrollTop();

    // display area and height
    let windowHeight = $(this).height();
    // total document height
    let docHeight = $(this).height();

    if (scrollTop + windowHeight >= docHeight - 10) scrollBtn.fadeIn();
    else scrollBtn.fadeOut();
  });

  // handle click on scroll btn
  scrollBtn.on("click", function (e) {
    e.preventDefault();
    $("html,body").animate({ scrollTop: 0 }, "slow");
  });
});
