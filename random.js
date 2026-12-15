// Fragments: random fragment. Regenerate the list when fragments are added.
var fragmentPages = ["i-dont-have-long.html", "to-sit-in-the-woods.html", "the-few-and-far-between.html", "part-of-the-wild.html", "more-than-the-mountain.html", "science-today.html", "almost-grown-now.html", "entwined-with-loss.html", "stand-up-and-stand-out.html", "the-courage-to-feel.html", "knowing-judgement-and-anxiety.html", "in-the-face-of-the-damned.html", "birdsong-and-bluebells.html", "a-buzzard-will-help-you-see.html", "whether-youre-a-seasoned-dawn-goer-or-newcomer.html", "experience-natures-symphony.html", "simply-enter-the-code.html", "blue-wood-and-brimstone.html", "white-wings-willow-warble.html", "a-pink-wood-to-a-mossy-green.html", "the-sight-of-a-woodland-transformed.html", "a-herald-of-the-west.html", "so-they-bite-through-to-the-nectary.html", "in-the-end-some-even-hear-song.html", "similar-to-the-pale-above-the-dark.html", "a-dark-eye.html", "sundown-sound.html", "hard-with-enduring-faces.html", "granite-sandstone-crumbling-folding.html", "wind-and-salt-water.html", "a-million-return.html", "arrowing-into-the-sea-at-bass-rock.html", "raucous-as-gulls.html", "my-play-style-is-motion-sickness.html", "dad-was-working-on-something-really-cool.html", "and-hid-in-mist.html", "theyll-watch-us-anyhow.html", "women-of-ambient.html", "jesus-blood-never-failed-me-yet.html", "youre-still-alive-after-the-night.html", "a-crystal-river-the-rocks-simply-waiting.html", "from-wood-marsh-and-fen.html", "and-in-orcadian-tombs.html", "hunters-to-the-last.html", "society-of-birds.html", "the-mill-in-the-valley-where-the-kingfisher-flies.html", "your-favorite-color.html", "the-favorite-color-of-the-good-friend.html", "the-color-of-the-fire.html", "either-yellow-or-white.html", "9-pictograms.html", "of-a-non-complex-nature.html", "i-think-the-best-way-to-handle-this-is-to-start-from-scratch.html", "paired-with-a-calm-voiceover-about-different-types-of-coffee.html", "okay-okay-okay-okay.html", "darkness-visible.html", "crowthers-show-business-career.html", "self-financed-and-ultra-limited.html", "silence-transcribed-as-words.html", "without-disguise.html", "probabilistic-realism.html"];
document.addEventListener('DOMContentLoaded', function () {
    var links = document.querySelectorAll('#random-link, #random-link-bottom');
    links.forEach(function (link) {
    link.addEventListener('click', function (event) {
        event.preventDefault();
        var here = window.location.pathname.split('/').pop();
        var choices = fragmentPages.filter(function (page) { return page !== here; });
        var pick = choices[Math.floor(Math.random() * choices.length)];
        window.location.href = pick;
    });
    });
});
