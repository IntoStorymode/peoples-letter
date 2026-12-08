/*
  CARD SETTINGS — change these to make the card yours.
  This file and game.js are the only two files you need to touch.
*/
window.CARD = {
  // The charity your card points to. "url" should be the charity's OWN donation page
  // (for example their JustGiving or website donate page). Leave it "" until you have one.
  charity: {
    name: "The People's Letters",
    url: "https://www.instagram.com/nikitalksclass/p/DgkCBx5iBSP/?hl=en",
    why: "A worker-owned co-operative bookshop and community hub in Bethnal Green, built on diversity and collective care. They're aiming to sell 2,000 books before the year ends, and they've already sold over 1,000. Would you join them?"
  },

  // Used when the link doesn't say who the card is to / from.
  // (Make personalised links with make-link.html.)
  defaults: {
    to: "you",
    from: "a friend",
    message: "Merry Christmas! I made you a little game instead of a card.\nPlay it to the end — there's something waiting for you."
  },

  // Colours of the card. Any CSS colour works.
  colours: {
    ground: "#1d3b2a",   // the table the envelope sits on
    envelope: "#fbfaf7", // the white envelope
    accent: "#c41e3a",   // wax seal and buttons
    ink: "#1f1f1f"       // writing on paper
  },

  // Link to the template people can fork to make their own card. Leave "" to hide the button.
  templateUrl: "https://github.com/PlayableStories/PlayableWishes",

  // Small credit line on the last screen. Leave text "" to hide it.
  credit: { text: "Made at Playable Stories", url: "https://github.com/PlayableStories" }
};
