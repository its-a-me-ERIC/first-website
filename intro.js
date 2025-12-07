document.addEventListener("DOMContentLoaded", () => {
  // Check if intro has already been shown in this session
  if (sessionStorage.getItem("introShown")) {
    // Skip intro if user already saw it in this tab
    window.location.href = "josahomePage.html";
    return;
  }

  const logo = document.getElementById("logo");

  // Function to blink logo
  function blinkLogo(times, interval) {
    let count = 0;
    const blinkInterval = setInterval(() => {
      logo.style.opacity = logo.style.opacity === "1" ? "0" : "1";
      count++;
      if (count >= times * 2) { // times*2 because opacity toggles
        clearInterval(blinkInterval);
        setTimeout(() => {
          window.location.href = "josaHomePage.html"; // go to homepage after blinking
        }, 2000);
      }
    }, interval);
  }

  // When drop + bounce animation ends
  logo.addEventListener("animationend", () => {
    blinkLogo(4, 300); // 4 blinks, 0.8s interval
    sessionStorage.setItem("introShown", "true"); // mark intro as shown for this tab session
  });
});
