/*
 * jQuery Tiny Pub/Sub
 * https://github.com/cowboy/jquery-tiny-pubsub
 *
 * Copyright (c) 2013 "Cowboy" Ben Alman
 * Licensed under the MIT license.
 */

(function($) {

  var o = $({});

  function derivatives(topic) {
    return topic.split("/").map(function (e, i, arr) {
      var copy = arr.slice(0);
      return i === 0 ? topic : (copy.splice(i, 1, "*"), copy.join("/"));
    });
  }

  $.subscribe = function() {
    o.on.apply(o, arguments);
  };

  $.unsubscribe = function() {
    o.off.apply(o, arguments);
  };

  $.publish = function(topic) {
    var args = Array.call.apply(Array, arguments);
    derivatives(topic).map(function (t) {
      o.trigger.apply(o, [t].concat(args));
    });
  };

}(jQuery));
