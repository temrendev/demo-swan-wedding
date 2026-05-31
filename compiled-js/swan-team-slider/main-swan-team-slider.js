"use strict";

window.onload = function () {
  console.log("[Swan Team Slider]\thas been initialized.");
  /*
  	*	Set the core definitions.
  */

  SwanSlider.slider.element = document.querySelector('#team-block');
  SwanSlider.slider.members = SwanSlider.slider.element.querySelectorAll('img');
  SwanSlider.slider.currentMember.element = document.querySelector('#active-image');
  SwanSlider.slider.currentMember.id = parseInt(SwanSlider.slider.currentMember.element.dataset.memberId);
  SwanSlider.slider.el_MemberMeta.position = SwanSlider.slider.element.querySelector('#member-pos');
  SwanSlider.slider.el_MemberMeta.name = SwanSlider.slider.element.querySelector('#member-name');
  SwanSlider.slider.el_MemberMeta.desc = SwanSlider.slider.element.querySelector('#wr-member-desc');
  /*
  	*	Check if browser is IE11.
  */

  if (!!window.MSInputMethodContext && !!document.documentMode) {
    var el_WR_TeamImages = document.querySelector('#team-image');
    /*
    	*	Iterate through each of the incompatible member components.
    */

    for (var i = 0; i < SwanSlider.slider.members.length; i++) {
      /*
      	*	Store a reference to the incompatible member component.
      */
      var COMP_MemberInc = SwanSlider.slider.members[i];
      /*
      	*	Store the necessary values of the incompatible member component.
      */

      var naturalWidth = COMP_MemberInc.naturalWidth;
      var naturalHeight = COMP_MemberInc.naturalHeight;
      var imageSource = COMP_MemberInc.src;
      var memberId = COMP_MemberInc.dataset.memberId;
      var memberName = COMP_MemberInc.dataset.memberName;
      var memberTitle = COMP_MemberInc.dataset.memberTitle;
      var memberDesc = COMP_MemberInc.dataset.memberDesc;
      /*
      	*	Create IE11 compatible SVG component.
      */

      var COMP_MemberIE11 = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      COMP_MemberIE11.setAttribute('class', 'member-ie11');
      COMP_MemberIE11.setAttribute('width', naturalWidth);
      COMP_MemberIE11.setAttribute('height', naturalHeight);
      COMP_MemberIE11.setAttribute('data-member-id', memberId);
      COMP_MemberIE11.setAttribute('data-member-name', memberName);
      COMP_MemberIE11.setAttribute('data-member-title', memberTitle);
      COMP_MemberIE11.setAttribute('data-member-desc', memberDesc);
      var COMP_MemberIE11_IMG = document.createElementNS('http://www.w3.org/2000/svg', 'image');
      COMP_MemberIE11_IMG.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
      COMP_MemberIE11_IMG.setAttributeNS('http://www.w3.org/1999/xlink', 'href', imageSource);
      COMP_MemberIE11_IMG.setAttribute('x', '0');
      COMP_MemberIE11_IMG.setAttribute('y', '0');
      COMP_MemberIE11_IMG.setAttribute('width', naturalWidth);
      COMP_MemberIE11_IMG.setAttribute('height', naturalHeight);
      COMP_MemberIE11_IMG.setAttribute('filter', 'url(#blackwhite)');
      /*
      	*	Assemble the newly IE11 compatible SVG component.
      */

      COMP_MemberIE11.appendChild(COMP_MemberIE11_IMG);
      console.log('\n\n[Member IE11]');
      console.log(COMP_MemberIE11);
      /*
      	*	Replace the incompatible member with the IE11 compatible SVG component.
      */

      el_WR_TeamImages.replaceChild(COMP_MemberIE11, COMP_MemberInc);
    }
    /*
    	*	Add the <#active-image> id to the third member.
    */


    el_WR_TeamImages.children[2].setAttribute('id', 'active-image');
    /*
    	*	Reassign the member list property to the newly created IE11
    		compatible member list.	
    */

    SwanSlider.slider.members = SwanSlider.slider.element.querySelectorAll('.member-ie11');
    /*
    	*	Reassign the current member to the newly created IE11 compatible
    		member component.
    */

    SwanSlider.slider.currentMember.element = SwanSlider.slider.element.querySelector('#active-image');
    SwanSlider.slider.currentMember.id = parseInt(SwanSlider.slider.currentMember.element.getAttribute('data-member-id'));
  }
  /*
  	*	Assign the event listeners to the <Slider Navigation Buttons>.
  */


  SwanSlider.slider.element.querySelector('#btn-previous-member').addEventListener('click', SwanSlider.handler_PreviousMember);
  SwanSlider.slider.element.querySelector('#btn-next-member').addEventListener('click', SwanSlider.handler_NextMember);
};