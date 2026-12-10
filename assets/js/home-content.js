(function () {
  var content = window.portfolioContent;
  var introduction = content && content.homeIntroduction;
  var target = document.querySelector("[data-home-introduction]");

  if (typeof introduction !== "string" || !target) {
    throw new Error("Home introduction data or target is missing.");
  }

  target.textContent = introduction;
})();
