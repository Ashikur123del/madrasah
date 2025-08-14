window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.navbar-custom');
  if (window.scrollY > 300) {
    navbar.classList.add('sticky-top');
  } else {
    navbar.classList.remove('sticky-top');
  }
});


var swiper = new Swiper(".mySwiper", {
  direction: 'horizontal',
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});


var swiper = new Swiper(".swiper-container", {
  slidesPerView: 5,
  spaceBetween: 10,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {

    0: {
      slidesPerView: 1,
      spaceBetween: 10,
    },

    576: {
      slidesPerView: 2,
      spaceBetween: 20,
    },

    992: {
      slidesPerView: 3,
      spaceBetween: 20,
    },

    1200: {
      slidesPerView: 4,
      spaceBetween: 30,
    },

    1400: {
      slidesPerView: 5,
      spaceBetween: 30,
    }
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});


var swiper = new Swiper(".swiper-cont", {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1200: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },
});


var swiper = new Swiper(".swiper-context", {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    992: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    1200: {
      slidesPerView: 4,
      spaceBetween: 30,
    },
  },
});



var swiper = new Swiper(".swiper-contexts", {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },

    992: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },
});



var swiper = new Swiper(".mySwiperss", {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 30,

  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 20
    },
    992: {
      slidesPerView: 2,
      spaceBetween: 30
    }
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});


// header active
const navLinks = document.querySelectorAll('.nav-link');
let originalActiveLink = document.querySelector('.nav-link.acctik');
navLinks.forEach(link => {
  link.addEventListener('mouseenter', () => {
    if (originalActiveLink) {
      originalActiveLink.classList.remove('acctik');
    }
    link.classList.add('acctik');
  });
  link.addEventListener('mouseleave', () => {
    link.classList.remove('acctik');
    if (originalActiveLink) {
      originalActiveLink.classList.add('acctik');
    }
  });
});





// order
const dateBox = document.querySelector('.date-box');
dateBox.addEventListener('mouseover', () => {
  dateBox.classList.add('swap-order');
});

dateBox.addEventListener('mouseout', () => {
  dateBox.classList.remove('swap-order');
});




function countup(element, target) {
  let count = 0;
  const increment = target / 200;
  const interval = setInterval(() => {
    count += increment;
    if (count > target) {
      element.innerText = target;
      clearInterval(interval);
    } else {
      element.innerText = Math.ceil(count);
    }
  }, 10);
}

const counterTitles = document.querySelectorAll('[data-target]');
counterTitles.forEach((title) => {
  const targetValue = parseInt(title.getAttribute('data-target'));
  countup(title, targetValue);
});




document.addEventListener('DOMContentLoaded', function () {
  function initializeSwiper(containerSelector) {
    const swiperContainer = document.querySelector(containerSelector);
    if (swiperContainer && !swiperContainer.swiper) { 
      new Swiper(swiperContainer, {
        slidesPerView: 3,
        spaceBetween: 30,
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        breakpoints: {
          320: {
            slidesPerView: 1,
            spaceBetween: 20
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 30
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 30
          }
        }
      });
    }
  }


  // tabs
  initializeSwiper('#all-media .swiper-cont');
  const galleryTabs = document.getElementById('galleryTabs');
  galleryTabs.addEventListener('shown.bs.tab', function (event) {
    const activeTabPaneId = event.target.getAttribute('data-bs-target');

    if (activeTabPaneId === '#all-photos') {
      console.log('"All Photos" tab activated');
    } else if (activeTabPaneId === '#all-videos') {
      console.log('“All Videos” tab activated');
    } else if (activeTabPaneId === '#all-media') {
      const swiperInstance = document.querySelector('#all-media .swiper-cont').swiper;
      if (swiperInstance) {
        swiperInstance.update();
      }
    }
  });
});



// Arry
document.addEventListener('DOMContentLoaded', function () {
  const scrollButton = document.querySelector('.right-arry');
  function handleScroll() {
    if (window.scrollY > 300) {
      scrollButton.classList.add('show');
    } else {
      scrollButton.classList.remove('show');
    }
  }
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
  window.addEventListener('scroll', handleScroll);
  scrollButton.addEventListener('click', scrollToTop);
});


