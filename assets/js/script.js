
    let historyStack = [];

    function openScreen(id) {
      const current = document.querySelector('.offcanvas-screen.active');
      historyStack.push(current.id);

      current.classList.remove('active');
      document.getElementById(id).classList.add('active');
    }

    function goBack() {
      const current = document.querySelector('.offcanvas-screen.active');
      current.classList.remove('active');

      const prev = historyStack.pop();
      document.getElementById(prev).classList.add('active');
    }

    // Mobile Script


    document.addEventListener('DOMContentLoaded', function () {

      const desktop = document.querySelector('#hcCarousel');
      const mobile = document.querySelector('#hcCarouselMobile');

      if (desktop) {
        new bootstrap.Carousel(desktop, { interval: 4000 });
      }

      if (mobile) {
        new bootstrap.Carousel(mobile, { interval: 3000 });
      }

    });



