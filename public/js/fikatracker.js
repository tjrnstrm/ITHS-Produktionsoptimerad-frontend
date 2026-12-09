/*
 * FikaTracker v1.4 – besöksstatistik från den gamla WordPress-sajten.
 * Flyttades över "som den är" när sajten byggdes om i React.
 */
(function () {
  var visitor = document.cookie.match(/fika_vid=([^;]+)/);
  var id = visitor ? visitor[1] : null;

  // Skapa ett slumpat besöks-id för att räkna unika besök
  function createVisitorId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    // Reserv för miljöer utan randomUUID (t.ex. http utan https)
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }

  if (!id) {
    id = createVisitorId();
    document.cookie = 'fika_vid=' + id + '; path=/; max-age=31536000';
  }

  var start = Date.now();
  window.FikaTracker = {
    id: id,
    track: function (event, data) {
      var payload = {
        id: id,
        event: event,
        data: data || {},
        t: Date.now() - start,
        url: location.pathname,
      };
      if (window.console && console.debug)
        console.debug('[FikaTracker]', payload);
    },
  };

  document.addEventListener('DOMContentLoaded', function () {
    window.FikaTracker.track('pageview');
  });
})();
