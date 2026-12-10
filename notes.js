// Fugue State: on narrow screens, collect sidenotes at the end of the
// article as footnotes, instead of showing them in the flow.
// On wide screens they stay exactly where Tufte CSS puts them, in the margin.
// If JavaScript is off, the CSS fallback shows them in the flow on mobile.
(function () {
  var QUERY = "(max-width: 760px)";

  function relocate() {
    var mobile = window.matchMedia(QUERY).matches;
    var article = document.querySelector("article");
    if (!article) return;

    var notes = Array.prototype.slice.call(article.querySelectorAll(".sidenote"));

    if (mobile) {
      // No sidenotes on this page (e.g. the front page): don't create
      // an empty Notes section.
      if (notes.length === 0) {
        var stale = document.getElementById("endnotes");
        if (stale) stale.remove();
        return;
      }
      var endnotes = document.getElementById("endnotes");
      if (!endnotes) {
        endnotes = document.createElement("section");
        endnotes.id = "endnotes";
        var heading = document.createElement("h2");
        heading.textContent = "Notes";
        endnotes.appendChild(heading);
        // Place Notes above the "back to Fugue State" link, not after it.
        var backLink = article.querySelector('a[href="index.html"]');
        var backSection = backLink ? backLink.closest("section") : null;
        if (backSection) {
          article.insertBefore(endnotes, backSection);
        } else {
          article.appendChild(endnotes);
        }
      }
      notes.forEach(function (note, index) {
        if (note.parentNode === endnotes) return;
        // Explicit number for the endnotes list: the CSS counter
        // would read 2 for both notes once they are moved to the end,
        // because both marker labels come before them in the document.
        note.setAttribute("data-note-number", String(index + 1));
        // Leave a marker so the note can be put back on desktop.
        var marker = document.createElement("span");
        marker.className = "sidenote-anchor";
        marker.setAttribute("data-note", note.id || "");
        note.parentNode.insertBefore(marker, note);
        endnotes.appendChild(note);
      });
    } else {
      notes.forEach(function (note) {
        var marker = article.querySelector(".sidenote-anchor");
        if (!marker) return;
        note.removeAttribute("data-note-number");
        marker.parentNode.insertBefore(note, marker);
        marker.remove();
      });
      var endnotes = document.getElementById("endnotes");
      if (endnotes && !endnotes.querySelector(".sidenote")) endnotes.remove();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", relocate);
  } else {
    relocate();
  }
  window.matchMedia(QUERY).addEventListener("change", relocate);
})();
