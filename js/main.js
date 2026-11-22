//#region THEME SELECTION

$(function () {
  var $root = $("html");
  function isDark() {
    var t = $root.attr("data-theme");
    return (
      t === "dark" ||
      (t !== "light" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
  }
  function sync() {
    var dark = isDark();
    $root.attr("data-bs-theme", dark ? "dark" : "light");

    // Koyu temadaysa güneş (açığa geç), açık temadaysa ay (karanlığa geç)
    $("#theme i").toggleClass("fa-sun", dark).toggleClass("fa-moon", !dark);

    $("#theme").attr(
      "aria-label",
      dark ? "Açık temaya geç" : "Koyu temaya geç",
    );
  }
  sync();
  $("#theme").on("click", function () {
    $root.attr("data-theme", isDark() ? "light" : "dark");
    sync();
  });
  $(".toggle").on("click", function () {
    var $b = $(this),
      open = $b.attr("aria-expanded") === "true";
    $b.siblings(".more").slideToggle(200);
    $b.attr("aria-expanded", !open).text(
      open ? "Detayları göster" : "Detayları gizle",
    );
  });
});

//#endregion
