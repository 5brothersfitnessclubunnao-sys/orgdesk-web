/* OM auth-gate: Admin sirf asli Firebase login se.
   Master Admin (claim) ya Owner = true. Manager/Staff = false. Login nahi = false.
   localStorage ke kisi bhi nishan par bharosa nahi kiya jata. */
(function () {
  function waitUser() {
    return new Promise(function (resolve) {
      try {
        if (!(window.firebase && firebase.auth)) return resolve(null);
        var a = firebase.auth();
        if (a.currentUser) return resolve(a.currentUser);
        var done = false;
        var off = a.onAuthStateChanged(function (u) { if (done) return; done = true; try { off(); } catch (e) {} resolve(u || null); });
        setTimeout(function () { if (done) return; done = true; try { off(); } catch (e) {} resolve(a.currentUser || null); }, 4000);
      } catch (e) { resolve(null); }
    });
  }
  window.bfcIsAdmin = window.bfcIsAdmin || async function () {
    var u = await waitUser();
    if (!u) return false;
    try {
      var c = (await u.getIdTokenResult()).claims || {};
      if (c.masterAdmin === true) return true;
      var role = String(c.role || "").toLowerCase();
      if (!role && firebase.firestore) {
        try {
          var d = await firebase.firestore().collection("users").doc(u.uid).get();
          if (d.exists) role = String((d.data() || {}).role || "").toLowerCase();
        } catch (e) {}
      }
      return role !== "manager" && role !== "staff";
    } catch (e) { return false; }
  };
  window.bfcLogin = window.bfcLogin || async function () { return await window.bfcIsAdmin(); };
  window.bfcLogout = window.bfcLogout || async function () {
    try { if (window.firebase && firebase.auth) await firebase.auth().signOut(); } catch (e) {}
    return true;
  };
})();
