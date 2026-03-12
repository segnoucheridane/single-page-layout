 
    /*
     * 1. Add shadow to navbar when the page is scrolled
     */
    const navbar = document.getElementById("navbar");

    window.addEventListener("scroll", function () {
      if (window.scrollY > 10) {
        navbar.classList.add("is-scrolled");
      } else {
        navbar.classList.remove("is-scrolled");
      }
    });


    /*
     * 2. Hamburger menu – toggle the mobile menu open and closed
     */
    const hamburger  = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobile-menu");

    hamburger.addEventListener("click", function () {
      const isOpen = !mobileMenu.hidden;

      if (isOpen) {
        /* Close the menu */
        mobileMenu.hidden = true;
        hamburger.classList.remove("is-open");
        hamburger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      } else {
        /* Open the menu */
        mobileMenu.hidden = false;
        hamburger.classList.add("is-open");
        hamburger.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden"; /* stop page scrolling */
      }
    });

    /* Close the mobile menu when any link inside it is clicked */
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.hidden = true;
        hamburger.classList.remove("is-open");
        hamburger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });


    /*
     * 3. Highlight the active nav link as the user scrolls
     *    Uses IntersectionObserver to detect which section is on screen.
     */
    const sections = document.querySelectorAll("main section");
    const navLinks = document.querySelectorAll(".navbar__links a, .mobile-menu a");

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            /* Remove active from all links */
            navLinks.forEach(function (link) {
              link.classList.remove("is-active");
            });
            /* Add active to the link pointing to this section */
            const id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
              if (link.getAttribute("href") === "#" + id) {
                link.classList.add("is-active");
              }
            });
          }
        });
      },
      {
        /* Trigger when at least 40% of the section is visible */
        threshold: 0.4
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });