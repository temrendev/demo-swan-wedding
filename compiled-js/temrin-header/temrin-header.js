"use strict";

document.addEventListener('DOMContentLoaded', function () {
  /*
  	*	Store a reference to the header element.
  */
  var header = document.querySelector('header');
  /*
  	*	Define the amount of the pixel threshold.
  */

  var SCROLL_THRESHOLD = 16;
  /*
  	*	Execute the checker function for once.
  */

  check_Header();
  /*
  	*	Assign an event listener for the scroll event to the header.
  */

  window.addEventListener('scroll', check_Header);
  /* 	
  	+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
  
  	* [Function]	::: check_Header()
  	*
  	* @description	This function checks if the window is scrolled by the
  					specified threshold amount, if so it changes the
  					class attribute of the header element which changes
  					header's background from transparent to the theme color.
  
  	+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
  */

  function check_Header() {
    var thresholdStatus = header.classList.contains("scroll-threshold-passed"); // console.log("Threshold Status: \t" + thresholdStatus);

    /*
    	*	Check if mobile menu is active.
    */

    if (document.querySelector('.temrin-mobile-menu')) {
      return false;
    }
    /*
    	*	Check if threshold has not been passed.
    */


    if (window.pageYOffset <= SCROLL_THRESHOLD) {
      /*
      	*	Check if header has the threshold class.
      */
      if (thresholdStatus) {
        header.classList.remove('scroll-threshold-passed');
      }

      return;
    } else {
      /*
      	*	Check if the header does not have
      */
      if (!thresholdStatus) {
        header.classList.add('scroll-threshold-passed');
      }
    }
  }
});