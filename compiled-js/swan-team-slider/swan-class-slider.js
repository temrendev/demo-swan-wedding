"use strict";

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

var SwanSlider = /*#__PURE__*/function () {
  function SwanSlider() {
    _classCallCheck(this, SwanSlider);
  }

  _createClass(SwanSlider, null, [{
    key: "handler_PreviousMember",
    value:
    /*
    	*	@property	slider
    	*
    	*	@desc		Stores the information about about
    					the <Team Slider>
    	*
    	*	@type		Object
    	*	@access		public static
    	*
    	*	Sub-properties
    	
    	@subproperty	HTMLElement element
    
    					Stores the element node of the
    					<Swan Slider>
    
    	@subproperty	NodeList	members
    
    					Stores the list of the member image elements.
    
    	@subproperty	Object		currentMember
    
    					element: 	Stores the image element of the currently
    					selected member.
    
    					id: 		Stores the id of the currently selected
    								member.
    */

    /*
    	*	@method		handler_PreviousMember()
    	*
    	*	@desc		Event handler callback for click events of the <previous
    					member button>.
    
    					It selects the previous member element in the line.
    	*
    	*	@access		public static
    */
    function handler_PreviousMember() {
      var previousMemberId;
      var previousMember;
      /*
      	*	Check if the active member is the first member of the slider.
      */

      if (SwanSlider.slider.currentMember.id === 0) {
        previousMemberId = SwanSlider.slider.members.length - 1;
        previousMember = SwanSlider.slider.members[previousMemberId];
      } else {
        previousMemberId = SwanSlider.slider.currentMember.id - 1;
        previousMember = SwanSlider.slider.members[previousMemberId];
      }
      /*
      	*	Activate the new member element.
      */


      SwanSlider.slider.currentMember.element.removeAttribute('id');
      previousMember.setAttribute('id', 'active-image');
      /*
      	*	Set the current member data.
      */

      SwanSlider.slider.currentMember.element = previousMember;
      SwanSlider.slider.currentMember.id = previousMemberId;
      /*
      	*	Set the current member content.
      */

      SwanSlider.slider.el_MemberMeta.position.innerText = SwanSlider.slider.members[previousMemberId].getAttribute('data-member-title');
      SwanSlider.slider.el_MemberMeta.name.innerText = SwanSlider.slider.members[previousMemberId].getAttribute('data-member-name');
      SwanSlider.slider.el_MemberMeta.desc.innerHTML = SwanSlider.slider.members[previousMemberId].getAttribute('data-member-desc');
    }
    /*
    	*	@method		handler_NextMember()
    	*
    	*	@desc		Event handler callback for click events of the <next
    					member button>.
    
    					It selects the next member element in the line.
    	*
    	*	@access		public static
    */

  }, {
    key: "handler_NextMember",
    value: function handler_NextMember() {
      var nextMemberId;
      var nextMember;
      /*
      	*	Check if the active member is the last member of the slider.
      */

      if (SwanSlider.slider.currentMember.id === SwanSlider.slider.members.length - 1) {
        nextMemberId = 0;
        nextMember = SwanSlider.slider.members[nextMemberId];
      } else {
        nextMemberId = SwanSlider.slider.currentMember.id + 1;
        nextMember = SwanSlider.slider.members[nextMemberId];
      }
      /*
      	*	Activate the new member element.
      */


      SwanSlider.slider.currentMember.element.removeAttribute('id');
      nextMember.setAttribute('id', 'active-image');
      /*
      	*	Set the current member data.
      */

      SwanSlider.slider.currentMember.element = nextMember;
      SwanSlider.slider.currentMember.id = nextMemberId;
      /*
      	*	Set the current member content.
      */

      SwanSlider.slider.el_MemberMeta.position.innerText = SwanSlider.slider.members[nextMemberId].getAttribute('data-member-title');
      SwanSlider.slider.el_MemberMeta.name.innerText = SwanSlider.slider.members[nextMemberId].getAttribute('data-member-name');
      SwanSlider.slider.el_MemberMeta.desc.innerHTML = SwanSlider.slider.members[nextMemberId].getAttribute('data-member-desc');
    }
  }]);

  return SwanSlider;
}();

_defineProperty(SwanSlider, "slider", {
  element: null,
  el_MemberMeta: {
    position: null,
    name: null,
    desc: null
  },
  members: null,
  currentMember: {
    element: null,
    id: null
  }
});