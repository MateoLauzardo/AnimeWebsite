document.addEventListener('DOMContentLoaded', function() {
  
  
  // When the page fully loads, add the "visible" class
  window.addEventListener('load', () => {
    document.body.classList.add('visible');
  });
  
  
  const popularSection = document.querySelector('.Secondgif .images2');
  const scrollAmount = 305; // Match this with your image width + gap
  let scrollInterval;

  function autoScroll() {
    if (popularSection.scrollLeft + popularSection.clientWidth >= popularSection.scrollWidth) {
      // If at end, scroll back to start
        popularSection.scrollTo({
        left: 0,
        behavior: "auto"
      });
    } else {
      // Otherwise scroll right
      popularSection.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  }

  // Start auto-scrolling every 3 seconds
  function startScrolling() {
    scrollInterval = setInterval(autoScroll, 3000);
  }
  startScrolling();

  // Pause on hover
  popularSection.addEventListener('mouseenter', function() {
    clearInterval(scrollInterval);
  });

  // Resume when mouse leaves
  popularSection.addEventListener('mouseleave', function() {
    startScrolling();
  });
});