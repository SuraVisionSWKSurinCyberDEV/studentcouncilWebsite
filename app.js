(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  const copy = {
    th: {
      topline: "STUDENT VOICE Â· SHARED IDEAS Â· REAL ACTION", toplink: "à¸ªà¹ˆà¸‡à¹€à¸ªà¸µà¸¢à¸‡à¸‚à¸­à¸‡à¸„à¸¸à¸“ <i data-lucide=\"arrow-up-right\" class=\"icon\" aria-hidden=\"true\"></i>", brandSub: "STUDENT COUNCIL Â· SURIN", menuLabel: "à¹€à¸¡à¸™à¸¹à¹€à¸§à¹‡à¸šà¹„à¸‹à¸•à¹Œ",
      menuAbout: "à¸£à¸¹à¹‰à¸ˆà¸±à¸à¸ªà¸ à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™", menuTeam: "à¸—à¸µà¸¡à¸ªà¸ à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™", menuActivities: "à¸à¸´à¸ˆà¸à¸£à¸£à¸¡à¹à¸¥à¸°à¹‚à¸„à¸£à¸‡à¸à¸²à¸£", menuNews: "à¸‚à¹ˆà¸²à¸§à¸ªà¸²à¸£", menuGallery: "à¸ à¸²à¸žà¸à¸´à¸ˆà¸à¸£à¸£à¸¡", menuContact: "à¸•à¸´à¸”à¸•à¹ˆà¸­à¹à¸¥à¸°à¸ªà¹ˆà¸‡à¸„à¸§à¸²à¸¡à¸„à¸´à¸”à¹€à¸«à¹‡à¸™",
      navAbout: "à¸£à¸¹à¹‰à¸ˆà¸±à¸à¹€à¸£à¸²", navTeam: "à¸—à¸µà¸¡à¸ªà¸ à¸²", navWork: "à¹‚à¸„à¸£à¸‡à¸à¸²à¸£", navNews: "à¸‚à¹ˆà¸²à¸§à¸ªà¸²à¸£", navContact: "à¸•à¸´à¸”à¸•à¹ˆà¸­",
      homeMenuHint: "à¹€à¸¥à¸·à¸­à¸à¸«à¸±à¸§à¸‚à¹‰à¸­à¸—à¸µà¹ˆà¸•à¹‰à¸­à¸‡à¸à¸²à¸£à¹„à¸”à¹‰à¸ˆà¸²à¸à¸›à¸¸à¹ˆà¸¡ â€œà¹€à¸¡à¸™à¸¹à¹€à¸§à¹‡à¸šà¹„à¸‹à¸•à¹Œâ€ à¸”à¹‰à¸²à¸™à¸šà¸™", homeFocus: "STUDENT COUNCIL Â· OUR FOCUS", homeListen: "à¸£à¸±à¸šà¸Ÿà¸±à¸‡à¸—à¸¸à¸à¹€à¸ªà¸µà¸¢à¸‡", homeListenText: "à¹€à¸›à¸´à¸”à¸žà¸·à¹‰à¸™à¸—à¸µà¹ˆà¹ƒà¸«à¹‰à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¸¡à¸µà¸ªà¹ˆà¸§à¸™à¸£à¹ˆà¸§à¸¡", homeAct: "à¸£à¹ˆà¸§à¸¡à¸„à¸´à¸”à¹à¸¥à¸°à¸¥à¸‡à¸¡à¸·à¸­à¸—à¸³", homeActText: "à¸žà¸±à¸’à¸™à¸²à¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™à¹„à¸›à¸”à¹‰à¸§à¸¢à¸à¸±à¸™", homeUpdates: "à¸ªà¸·à¹ˆà¸­à¸ªà¸²à¸£à¸­à¸¢à¹ˆà¸²à¸‡à¹‚à¸›à¸£à¹ˆà¸‡à¹ƒà¸ª", homeUpdatesText: "à¸•à¸´à¸”à¸•à¸²à¸¡à¸‚à¹ˆà¸²à¸§à¹à¸¥à¸°à¸à¸´à¸ˆà¸à¸£à¸£à¸¡à¹„à¸”à¹‰à¹ƒà¸™à¹€à¸¡à¸™à¸¹",
      heroEyebrow: "à¸ªà¸ à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™ Â· à¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™à¸ªà¸¸à¸£à¸§à¸´à¸—à¸¢à¸²à¸„à¸²à¸£ Â· à¸ªà¸¸à¸£à¸´à¸™à¸—à¸£à¹Œ", heroTitle: "à¹€à¸ªà¸µà¸¢à¸‡à¸‚à¸­à¸‡à¹€à¸£à¸²<br>à¸ªà¸£à¹‰à¸²à¸‡à¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™à¸—à¸µà¹ˆ<span class=\"blue-text\">à¸”à¸µà¸à¸§à¹ˆà¸²</span>", heroLead: "à¸žà¸·à¹‰à¸™à¸—à¸µà¹ˆà¸‚à¸­à¸‡à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¸ªà¸¸à¸£à¸§à¸´à¸—à¸¢à¸²à¸„à¸²à¸£à¸—à¸¸à¸à¸„à¸™ à¹€à¸žà¸·à¹ˆà¸­à¸£à¸±à¸šà¸Ÿà¸±à¸‡à¸„à¸§à¸²à¸¡à¸„à¸´à¸” à¹€à¸Šà¸·à¹ˆà¸­à¸¡à¹‚à¸¢à¸‡à¸œà¸¹à¹‰à¸„à¸™ à¹à¸¥à¸°à¹€à¸›à¸¥à¸µà¹ˆà¸¢à¸™à¸‚à¹‰à¸­à¹€à¸ªà¸™à¸­à¹ƒà¸«à¹‰à¹€à¸›à¹‡à¸™à¸à¸²à¸£à¸¥à¸‡à¸¡à¸·à¸­à¸—à¸³à¸—à¸µà¹ˆà¸ˆà¸±à¸šà¸•à¹‰à¸­à¸‡à¹„à¸”à¹‰",
      exploreWork: "à¸ªà¸³à¸£à¸§à¸ˆà¹‚à¸„à¸£à¸‡à¸à¸²à¸£", learnMore: "à¸£à¸¹à¹‰à¸ˆà¸±à¸à¸ªà¸ à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™", heroFootnote: "à¸£à¸±à¸šà¸Ÿà¸±à¸‡à¸­à¸¢à¹ˆà¸²à¸‡à¸•à¸±à¹‰à¸‡à¹ƒà¸ˆ Â· à¸—à¸³à¸‡à¸²à¸™à¸­à¸¢à¹ˆà¸²à¸‡à¹‚à¸›à¸£à¹ˆà¸‡à¹ƒà¸ª Â· à¹€à¸•à¸´à¸šà¹‚à¸•à¹„à¸›à¸”à¹‰à¸§à¸¢à¸à¸±à¸™", visualNoteOne: "à¸Ÿà¸±à¸‡à¹€à¸ªà¸µà¸¢à¸‡à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™", visualNoteTwo: "à¸¥à¸‡à¸¡à¸·à¸­à¹€à¸›à¸¥à¸µà¹ˆà¸¢à¸™à¹à¸›à¸¥à¸‡",
      principleOne: "à¸Ÿà¸±à¸‡à¸—à¸¸à¸à¹€à¸ªà¸µà¸¢à¸‡", principleOneSub: "à¸£à¸±à¸šà¸Ÿà¸±à¸‡à¸”à¹‰à¸§à¸¢à¸„à¸§à¸²à¸¡à¹€à¸‚à¹‰à¸²à¹ƒà¸ˆ", principleTwo: "à¸„à¸´à¸”à¸£à¹ˆà¸§à¸¡à¸à¸±à¸™", principleTwoSub: "à¹€à¸›à¸´à¸”à¸žà¸·à¹‰à¸™à¸—à¸µà¹ˆà¹ƒà¸«à¹‰à¸—à¸¸à¸à¸„à¸™à¸¡à¸µà¸ªà¹ˆà¸§à¸™à¸£à¹ˆà¸§à¸¡", principleThree: "à¸—à¸³à¹ƒà¸«à¹‰à¹€à¸à¸´à¸”à¸‚à¸¶à¹‰à¸™", principleThreeSub: "à¸ªà¸·à¹ˆà¸­à¸ªà¸²à¸£à¸„à¸§à¸²à¸¡à¸„à¸·à¸šà¸«à¸™à¹‰à¸²à¸­à¸¢à¹ˆà¸²à¸‡à¹‚à¸›à¸£à¹ˆà¸‡à¹ƒà¸ª",
      aboutKicker: "à¸£à¸¹à¹‰à¸ˆà¸±à¸à¸ªà¸ à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™", aboutTitle: "à¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™à¸—à¸µà¹ˆà¸”à¸µà¸‚à¸¶à¹‰à¸™<br>à¹€à¸£à¸´à¹ˆà¸¡à¸ˆà¸²à¸<span class=\"blue-text\">à¸à¸²à¸£à¸£à¹ˆà¸§à¸¡à¸¡à¸·à¸­</span>", aboutText: "à¸ªà¸ à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¹€à¸›à¹‡à¸™à¸•à¸±à¸§à¹à¸—à¸™à¹à¸¥à¸°à¸žà¸·à¹‰à¸™à¸—à¸µà¹ˆà¸à¸¥à¸²à¸‡à¸‚à¸­à¸‡à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™ à¹€à¸£à¸²à¸›à¸£à¸°à¸ªà¸²à¸™à¸„à¸§à¸²à¸¡à¸„à¸´à¸”à¹€à¸«à¹‡à¸™à¸à¸±à¸šà¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™ à¸ªà¸™à¸±à¸šà¸ªà¸™à¸¸à¸™à¸à¸´à¸ˆà¸à¸£à¸£à¸¡ à¹à¸¥à¸°à¸œà¸¥à¸±à¸à¸”à¸±à¸™à¹à¸™à¸§à¸„à¸´à¸”à¸—à¸µà¹ˆà¸Šà¹ˆà¸§à¸¢à¹ƒà¸«à¹‰à¸Šà¸µà¸§à¸´à¸•à¹ƒà¸™à¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™à¸”à¸µà¸‚à¸¶à¹‰à¸™à¸ªà¸³à¸«à¸£à¸±à¸šà¸—à¸¸à¸à¸„à¸™", shareIdea: "à¹à¸šà¹ˆà¸‡à¸›à¸±à¸™à¸„à¸§à¸²à¸¡à¸„à¸´à¸”à¸à¸±à¸šà¹€à¸£à¸²",
      valueListen: "à¸£à¸±à¸šà¸Ÿà¸±à¸‡", valueListenText: "à¹€à¸›à¸´à¸”à¹ƒà¸ˆà¸•à¹ˆà¸­à¸—à¸¸à¸à¸¡à¸¸à¸¡à¸¡à¸­à¸‡ à¹à¸¥à¸°à¸™à¸³à¹€à¸ªà¸µà¸¢à¸‡à¸‚à¸­à¸‡à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¹„à¸›à¸ªà¸·à¹ˆà¸­à¸ªà¸²à¸£à¸­à¸¢à¹ˆà¸²à¸‡à¸ªà¸£à¹‰à¸²à¸‡à¸ªà¸£à¸£à¸„à¹Œ", valueConnect: "à¹€à¸Šà¸·à¹ˆà¸­à¸¡à¹‚à¸¢à¸‡", valueConnectText: "à¸—à¸³à¸‡à¸²à¸™à¸£à¹ˆà¸§à¸¡à¸à¸±à¸™à¸£à¸°à¸«à¸§à¹ˆà¸²à¸‡à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™ à¸„à¸“à¸°à¸„à¸£à¸¹ à¹à¸¥à¸°à¸Šà¸¸à¸¡à¸Šà¸™à¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™", valueAct: "à¸¥à¸‡à¸¡à¸·à¸­à¸—à¸³", valueActText: "à¹€à¸›à¸¥à¸µà¹ˆà¸¢à¸™à¹„à¸­à¹€à¸”à¸µà¸¢à¹€à¸›à¹‡à¸™à¸à¸´à¸ˆà¸à¸£à¸£à¸¡à¹à¸¥à¸°à¹‚à¸„à¸£à¸‡à¸à¸²à¸£ à¸žà¸£à¹‰à¸­à¸¡à¸­à¸±à¸›à¹€à¸”à¸•à¸œà¸¥à¸à¸²à¸£à¸”à¸³à¹€à¸™à¸´à¸™à¸‡à¸²à¸™",
      schoolIdentityKicker: "à¸­à¸±à¸•à¸¥à¸±à¸à¸©à¸“à¹Œà¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™", schoolIdentityTitle: "à¸„à¸§à¸²à¸¡à¸›à¸£à¸°à¸žà¸¤à¸•à¸´à¸™à¸³à¸«à¸™à¹‰à¸²<br>à¸§à¸´à¸Šà¸²à¸•à¸²à¸¡à¸«à¸¥à¸±à¸‡", schoolIdentityText: "à¸„à¸•à¸´à¸žà¸ˆà¸™à¹Œà¸‚à¸­à¸‡à¸ªà¸¸à¸£à¸§à¸´à¸—à¸¢à¸²à¸„à¸²à¸£ à¹€à¸•à¸·à¸­à¸™à¹ƒà¸ˆà¹ƒà¸«à¹‰à¹€à¸£à¸²à¹ƒà¸ªà¹ˆà¹ƒà¸ˆà¸—à¸±à¹‰à¸‡à¸à¸²à¸£à¸§à¸²à¸‡à¸•à¸™à¹à¸¥à¸°à¸à¸²à¸£à¹€à¸£à¸µà¸¢à¸™à¸£à¸¹à¹‰", schoolWebsite: "à¹€à¸§à¹‡à¸šà¹„à¸‹à¸•à¹Œà¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™à¸ªà¸¸à¸£à¸§à¸´à¸—à¸¢à¸²à¸„à¸²à¸£",
      schoolPhilosophyLabel: "à¸›à¸£à¸±à¸Šà¸à¸²à¸à¸²à¸£à¸¨à¸¶à¸à¸©à¸²", schoolPhilosophy: "à¸™à¸•à¸ºà¸–à¸´ à¸›à¸à¸ºà¸à¸²à¸ªà¸¡à¸² à¸­à¸²à¸ à¸²<br>à¹à¸ªà¸‡à¸ªà¸§à¹ˆà¸²à¸‡à¹€à¸ªà¸¡à¸­à¸”à¹‰à¸§à¸¢à¸›à¸±à¸à¸à¸²à¹„à¸¡à¹ˆà¸¡à¸µ", ringLabel: "à¸„à¸§à¸²à¸¡à¸«à¸¡à¸²à¸¢à¸‚à¸­à¸‡à¸§à¸‡à¹à¸«à¸§à¸™ 3 à¸§à¸‡", ringAcademic: "à¸žà¸¸à¸—à¸˜à¸´à¸¨à¸¶à¸à¸©à¸²", ringEthics: "à¸ˆà¸£à¸´à¸¢à¸¨à¸¶à¸à¸©à¸²", ringPhysical: "à¸žà¸¥à¸¨à¸¶à¸à¸©à¸²",
      schoolColorsLabel: "à¸ªà¸µà¸›à¸£à¸°à¸ˆà¸³à¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™", schoolColorsText: "à¹€à¸‚à¸µà¸¢à¸§ Â· à¹€à¸«à¸¥à¸·à¸­à¸‡", schoolColorsNote: "à¹€à¸•à¸´à¸¡à¸ªà¸µà¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™à¸„à¸¹à¹ˆà¸à¸±à¸šà¹‚à¸—à¸™à¸Ÿà¹‰à¸²à¸«à¸¥à¸±à¸à¸‚à¸­à¸‡à¹€à¸§à¹‡à¸šà¹„à¸‹à¸•à¹Œ", identityNote: "à¸ªà¸±à¸à¸¥à¸±à¸à¸©à¸“à¹Œà¸§à¸‡à¹à¸«à¸§à¸™à¹ƒà¸™à¸«à¸™à¹‰à¸²à¸™à¸µà¹‰à¹€à¸›à¹‡à¸™à¸ à¸²à¸žà¸›à¸£à¸°à¸à¸­à¸šà¸„à¸§à¸²à¸¡à¸«à¸¡à¸²à¸¢ à¹„à¸¡à¹ˆà¹ƒà¸Šà¹ˆà¸•à¸£à¸²à¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™à¸‰à¸šà¸±à¸šà¸—à¸²à¸‡à¸à¸²à¸£", footerSchool: "à¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™à¸ªà¸¸à¸£à¸§à¸´à¸—à¸¢à¸²à¸„à¸²à¸£ Â· à¸ˆà¸±à¸‡à¸«à¸§à¸±à¸”à¸ªà¸¸à¸£à¸´à¸™à¸—à¸£à¹Œ",
      teamKicker: "à¸œà¸¹à¹‰à¹à¸—à¸™à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™", teamTitle: "à¸—à¸µà¸¡à¸—à¸µà¹ˆà¸žà¸£à¹‰à¸­à¸¡<br><span class=\"blue-text\">à¸—à¸³à¸‡à¸²à¸™à¹€à¸žà¸·à¹ˆà¸­à¸—à¸¸à¸à¸„à¸™</span>", teamIntro: "à¸žà¸šà¸à¸±à¸šà¸„à¸“à¸°à¸à¸£à¸£à¸¡à¸à¸²à¸£à¸ªà¸ à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¹à¸¥à¸°à¸—à¸µà¸¡à¸‡à¸²à¸™à¹à¸•à¹ˆà¸¥à¸°à¸à¹ˆà¸²à¸¢ à¹€à¸£à¸²à¸—à¸³à¸‡à¸²à¸™à¸£à¹ˆà¸§à¸¡à¸à¸±à¸™à¹€à¸žà¸·à¹ˆà¸­à¹ƒà¸«à¹‰à¸„à¸§à¸²à¸¡à¸„à¸´à¸”à¸‚à¸­à¸‡à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¹€à¸”à¸´à¸™à¸«à¸™à¹‰à¸²à¹„à¸”à¹‰à¸ˆà¸£à¸´à¸‡", teamTail: "à¹‚à¸„à¸£à¸‡à¸ªà¸£à¹‰à¸²à¸‡à¸„à¸“à¸°à¸à¸£à¸£à¸¡à¸à¸²à¸£",
      workKicker: "à¹‚à¸„à¸£à¸‡à¸à¸²à¸£à¹à¸¥à¸°à¸à¸´à¸ˆà¸à¸£à¸£à¸¡", workTitle: "à¹„à¸­à¹€à¸”à¸µà¸¢à¸—à¸µà¹ˆà¸à¸³à¸¥à¸±à¸‡<br><span class=\"blue-text\">à¹€à¸à¸´à¸”à¸‚à¸¶à¹‰à¸™à¸ˆà¸£à¸´à¸‡</span>", workIntro: "à¸•à¸´à¸”à¸•à¸²à¸¡à¹‚à¸„à¸£à¸‡à¸à¸²à¸£ à¸à¸´à¸ˆà¸à¸£à¸£à¸¡ à¹à¸¥à¸°à¸›à¸£à¸°à¹€à¸”à¹‡à¸™à¸—à¸µà¹ˆà¸ªà¸ à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¸à¸³à¸¥à¸±à¸‡à¸œà¸¥à¸±à¸à¸”à¸±à¸™", workTail: "à¹‚à¸„à¸£à¸‡à¸à¸²à¸£à¸‚à¸­à¸‡à¸ªà¸ à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™", suggestProject: "à¹€à¸ªà¸™à¸­à¹„à¸­à¹€à¸”à¸µà¸¢à¹‚à¸„à¸£à¸‡à¸à¸²à¸£ <i data-lucide=\"arrow-up-right\" class=\"icon\" aria-hidden=\"true\"></i>",
      newsKicker: "à¸­à¸±à¸›à¹€à¸”à¸•à¸ˆà¸²à¸à¹€à¸£à¸²", newsTitle: "à¸‚à¹ˆà¸²à¸§à¸ªà¸²à¸£à¹à¸¥à¸°<br><span class=\"blue-text\">à¹€à¸£à¸·à¹ˆà¸­à¸‡à¸£à¸²à¸§à¹ƒà¸™à¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™</span>", newsIntro: "à¸„à¸§à¸²à¸¡à¹€à¸„à¸¥à¸·à¹ˆà¸­à¸™à¹„à¸«à¸§à¸¥à¹ˆà¸²à¸ªà¸¸à¸”à¸ˆà¸²à¸à¸ªà¸ à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¹à¸¥à¸°à¸à¸´à¸ˆà¸à¸£à¸£à¸¡à¸—à¸µà¹ˆà¸Šà¸§à¸™à¸—à¸¸à¸à¸„à¸™à¸¡à¸²à¸¡à¸µà¸ªà¹ˆà¸§à¸™à¸£à¹ˆà¸§à¸¡", galleryKicker: "à¸ à¸²à¸žà¸à¸´à¸ˆà¸à¸£à¸£à¸¡", galleryTitle: "à¸Šà¹ˆà¸§à¸‡à¹€à¸§à¸¥à¸²à¸—à¸µà¹ˆà¹€à¸£à¸²<br><span class=\"blue-text\">à¸ªà¸£à¹‰à¸²à¸‡à¹„à¸›à¸”à¹‰à¸§à¸¢à¸à¸±à¸™</span>", galleryIntro: "à¸šà¸±à¸™à¸—à¸¶à¸à¸ à¸²à¸žà¸à¸´à¸ˆà¸à¸£à¸£à¸¡à¹à¸¥à¸°à¸šà¸£à¸£à¸¢à¸²à¸à¸²à¸¨à¸à¸²à¸£à¸—à¸³à¸‡à¸²à¸™à¸‚à¸­à¸‡à¸ªà¸ à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™",
      contactKicker: "à¸£à¹ˆà¸§à¸¡à¸ªà¹ˆà¸‡à¹€à¸ªà¸µà¸¢à¸‡", contactTitle: "à¸¡à¸µà¹„à¸­à¹€à¸”à¸µà¸¢à¸«à¸£à¸·à¸­<br>à¸­à¸¢à¸²à¸à¸šà¸­à¸à¸­à¸°à¹„à¸£à¸à¸±à¸šà¹€à¸£à¸²<span class=\"blue-text\">à¹„à¸«à¸¡?</span>", contactText: "à¸—à¸¸à¸à¸„à¸§à¸²à¸¡à¸„à¸´à¸”à¹€à¸«à¹‡à¸™à¸Šà¹ˆà¸§à¸¢à¹ƒà¸«à¹‰à¹€à¸£à¸²à¹€à¸‚à¹‰à¸²à¹ƒà¸ˆà¸ªà¸´à¹ˆà¸‡à¸—à¸µà¹ˆà¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¸•à¹‰à¸­à¸‡à¸à¸²à¸£à¸¡à¸²à¸à¸‚à¸¶à¹‰à¸™ à¸Šà¹ˆà¸­à¸‡à¸—à¸²à¸‡à¸•à¸´à¸”à¸•à¹ˆà¸­à¸ˆà¸°à¸›à¸£à¸°à¸à¸²à¸¨à¹€à¸¡à¸·à¹ˆà¸­à¸žà¸£à¹‰à¸­à¸¡à¹ƒà¸«à¹‰à¸šà¸£à¸´à¸à¸²à¸£", contactAside: "à¸—à¸¸à¸à¹€à¸ªà¸µà¸¢à¸‡à¸Šà¹ˆà¸§à¸¢à¹ƒà¸«à¹‰à¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™à¸”à¸µà¸‚à¸¶à¹‰à¸™à¹„à¸”à¹‰",
      contactCardLabel: "OPEN CHANNEL Â· COMING SOON", contactCardTitle: "à¸žà¸·à¹‰à¸™à¸—à¸µà¹ˆà¸£à¸±à¸šà¸Ÿà¸±à¸‡à¸„à¸§à¸²à¸¡à¸„à¸´à¸”à¹€à¸«à¹‡à¸™", contactCardText: "à¸Šà¹ˆà¸­à¸‡à¸—à¸²à¸‡à¸•à¸´à¸”à¸•à¹ˆà¸­à¸‚à¸­à¸‡à¸ªà¸ à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¸ˆà¸°à¸›à¸£à¸°à¸à¸²à¸¨à¸—à¸µà¹ˆà¸™à¸µà¹ˆà¹€à¸¡à¸·à¹ˆà¸­à¸žà¸£à¹‰à¸­à¸¡à¹ƒà¸«à¹‰à¸šà¸£à¸´à¸à¸²à¸£", contactCardBottom: "VOICE Â· IDEAS Â· ACTION",
      noTeam: "à¸¢à¸±à¸‡à¹„à¸¡à¹ˆà¸¡à¸µà¸‚à¹‰à¸­à¸¡à¸¹à¸¥à¸„à¸“à¸°à¸à¸£à¸£à¸¡à¸à¸²à¸£à¸—à¸µà¹ˆà¹€à¸œà¸¢à¹à¸žà¸£à¹ˆ", noProjects: "à¸¢à¸±à¸‡à¹„à¸¡à¹ˆà¸¡à¸µà¹‚à¸„à¸£à¸‡à¸à¸²à¸£à¸—à¸µà¹ˆà¹€à¸œà¸¢à¹à¸žà¸£à¹ˆ", noNews: "à¸à¸³à¸¥à¸±à¸‡à¹€à¸•à¸£à¸µà¸¢à¸¡à¸‚à¹ˆà¸²à¸§à¸ªà¸²à¸£à¸ˆà¸²à¸à¸ªà¸ à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™", noGallery: "à¸à¸³à¸¥à¸±à¸‡à¹€à¸•à¸£à¸µà¸¢à¸¡à¸ à¸²à¸žà¸à¸´à¸ˆà¸à¸£à¸£à¸¡", readMore: "à¸­à¹ˆà¸²à¸™à¸£à¸²à¸¢à¸¥à¸°à¹€à¸­à¸µà¸¢à¸”", projectCategory: "à¹‚à¸„à¸£à¸‡à¸à¸²à¸£", upcoming: "à¸à¸³à¸¥à¸±à¸‡à¸”à¸³à¹€à¸™à¸´à¸™à¸à¸²à¸£", projectIdea: "à¹à¸™à¸§à¸„à¸´à¸”à¹‚à¸„à¸£à¸‡à¸à¸²à¸£"
    },
    en: {
      topline: "STUDENT VOICE Â· SHARED IDEAS Â· REAL ACTION", toplink: "Share your voice <i data-lucide=\"arrow-up-right\" class=\"icon\" aria-hidden=\"true\"></i>", brandSub: "STUDENT COUNCIL Â· SURIN", menuLabel: "Explore website",
      menuAbout: "About the council", menuTeam: "Student council team", menuActivities: "Activities & projects", menuNews: "News & updates", menuGallery: "Photo gallery", menuContact: "Contact & feedback",
      navAbout: "About", navTeam: "Our team", navWork: "Projects", navNews: "Updates", navContact: "Contact",
      homeMenuHint: "Choose a section from the website menu above.", homeFocus: "STUDENT COUNCIL Â· OUR FOCUS", homeListen: "Listen to every voice", homeListenText: "Make room for students to take part", homeAct: "Think and act together", homeActText: "Help make school better", homeUpdates: "Communicate openly", homeUpdatesText: "Find news and activities in the menu",
      heroEyebrow: "Student Council Â· Surawittayakarn School Â· Surin", heroTitle: "Our voices<br>make school <span class=\"blue-text\">better</span>", heroLead: "A space for every Surawittayakarn student to share ideas, connect with one another, and turn thoughtful suggestions into action.",
      exploreWork: "Explore projects", learnMore: "Meet the student council", heroFootnote: "Listen with care Â· Work transparently Â· Grow together", visualNoteOne: "Listen to students", visualNoteTwo: "Make change happen",
      principleOne: "Listen to every voice", principleOneSub: "Lead with understanding", principleTwo: "Think together", principleTwoSub: "Make room for everyone", principleThree: "Take action", principleThreeSub: "Share progress openly",
      aboutKicker: "About the council", aboutTitle: "A better school<br>starts with <span class=\"blue-text\">working together</span>", aboutText: "The student council represents students and gives them a place to be heard. We connect ideas with the school, support activities, and champion changes that make school life better for everyone.", shareIdea: "Share an idea with us",
      valueListen: "Listen", valueListenText: "We welcome different perspectives and bring student voices forward constructively.", valueConnect: "Connect", valueConnectText: "We work together with students, teachers, and the wider school community.", valueAct: "Take action", valueActText: "We turn ideas into activities and projects, then share our progress.",
      schoolIdentityKicker: "School identity", schoolIdentityTitle: "Character before<br>academics", schoolIdentityText: "Surawittayakarnâ€™s motto reminds us to value both conduct and learning.", schoolWebsite: "Surawittayakarn School website",
      schoolPhilosophyLabel: "Educational philosophy", schoolPhilosophy: "Natthi paÃ±Ã±ÄsamÄ ÄbhÄ<br>There is no light equal to wisdom.", ringLabel: "What the three school rings represent", ringAcademic: "Wisdom", ringEthics: "Ethics", ringPhysical: "Physical education",
      schoolColorsLabel: "School colors", schoolColorsText: "Green Â· Yellow", schoolColorsNote: "School colors accent the websiteâ€™s blue palette.", identityNote: "The rings here are an illustrative motif, not the official school emblem.", footerSchool: "Surawittayakarn School Â· Surin Province",
      teamKicker: "Student representatives", teamTitle: "A team ready to<br><span class=\"blue-text\">work for everyone</span>", teamIntro: "Meet the student council and its working groups. Together, we help student ideas move forward.", teamTail: "Council structure",
      workKicker: "Projects & activities", workTitle: "Ideas becoming<br><span class=\"blue-text\">real change</span>", workIntro: "Follow the projects, activities, and issues the student council is working on.", workTail: "Student council projects", suggestProject: "Suggest a project <i data-lucide=\"arrow-up-right\" class=\"icon\" aria-hidden=\"true\"></i>",
      newsKicker: "From the council", newsTitle: "News and<br><span class=\"blue-text\">school stories</span>", newsIntro: "The latest updates from the student council and activities for everyone to join.", galleryKicker: "Photo gallery", galleryTitle: "Moments we<br><span class=\"blue-text\">make together</span>", galleryIntro: "A look back at student council activities and the people behind them.",
      contactKicker: "Join the conversation", contactTitle: "Have an idea<br>or something to tell us<span class=\"blue-text\">?</span>", contactText: "Every message helps us understand what students need. Contact channels will be announced when they are ready.", contactAside: "Every voice can help make school better",
      contactCardLabel: "OPEN CHANNEL Â· COMING SOON", contactCardTitle: "A space to be heard", contactCardText: "Student council contact channels will be announced here when available.", contactCardBottom: "VOICE Â· IDEAS Â· ACTION",
      noTeam: "No council profiles have been published yet.", noProjects: "No projects have been published yet.", noNews: "Student council updates are coming soon.", noGallery: "Activity photos are coming soon.", readMore: "Read details", projectCategory: "Project", upcoming: "In progress", projectIdea: "Project idea"
    }
  };

  const committees = [
    { name: "à¸›à¸£à¸°à¸˜à¸²à¸™à¹à¸¥à¸°à¸„à¸“à¸°à¸à¸£à¸£à¸¡à¸à¸²à¸£", name_en: "Council leadership", description: "à¸›à¸£à¸°à¸ªà¸²à¸™à¸‡à¸²à¸™à¸ à¸²à¸žà¸£à¸§à¸¡à¹à¸¥à¸°à¹€à¸›à¹‡à¸™à¸•à¸±à¸§à¹à¸—à¸™à¸ªà¸·à¹ˆà¸­à¸ªà¸²à¸£à¸„à¸§à¸²à¸¡à¸„à¸´à¸”à¹€à¸«à¹‡à¸™à¸‚à¸­à¸‡à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™", description_en: "Coordinate the council and represent student perspectives." },
    { name: "à¸à¹ˆà¸²à¸¢à¸à¸´à¸ˆà¸à¸£à¸£à¸¡", name_en: "Activities team", description: "à¸ªà¸™à¸±à¸šà¸ªà¸™à¸¸à¸™à¸à¸´à¸ˆà¸à¸£à¸£à¸¡à¸—à¸µà¹ˆà¹€à¸›à¸´à¸”à¹‚à¸­à¸à¸²à¸ªà¹ƒà¸«à¹‰à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¹„à¸”à¹‰à¸¡à¸µà¸ªà¹ˆà¸§à¸™à¸£à¹ˆà¸§à¸¡", description_en: "Create activities that invite students to take part." },
    { name: "à¸à¹ˆà¸²à¸¢à¸ªà¸·à¹ˆà¸­à¸ªà¸²à¸£à¹à¸¥à¸°à¸›à¸£à¸°à¸Šà¸²à¸ªà¸±à¸¡à¸žà¸±à¸™à¸˜à¹Œ", name_en: "Communications team", description: "à¹à¸šà¹ˆà¸‡à¸›à¸±à¸™à¸‚à¹ˆà¸²à¸§à¸ªà¸²à¸£ à¸£à¸±à¸šà¸Ÿà¸±à¸‡à¸‚à¹‰à¸­à¹€à¸ªà¸™à¸­à¹à¸™à¸° à¹à¸¥à¸°à¸­à¸±à¸›à¹€à¸”à¸•à¸„à¸§à¸²à¸¡à¸„à¸·à¸šà¸«à¸™à¹‰à¸²", description_en: "Share updates, collect ideas, and communicate progress." }
  ];

  const projects = [
    { title: "à¹€à¸§à¹‡à¸šà¹„à¸‹à¸•à¹Œà¸£à¸±à¸šà¸Ÿà¸±à¸‡à¸„à¸§à¸²à¸¡à¸„à¸´à¸”à¹€à¸«à¹‡à¸™à¹à¸¥à¸°à¹à¸ˆà¹‰à¸‡à¸›à¸±à¸à¸«à¸²à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™", title_en: "Student feedback and issue reporting", category: "à¸à¸²à¸£à¸¡à¸µà¸ªà¹ˆà¸§à¸™à¸£à¹ˆà¸§à¸¡", category_en: "Participation", summary: "à¸Šà¹ˆà¸­à¸‡à¸—à¸²à¸‡à¹ƒà¸«à¹‰à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¸ªà¹ˆà¸‡à¸›à¸±à¸à¸«à¸²à¹à¸¥à¸°à¸‚à¹‰à¸­à¹€à¸ªà¸™à¸­à¹à¸™à¸° à¸žà¸£à¹‰à¸­à¸¡à¸£à¸°à¸šà¸šà¸•à¸´à¸”à¸•à¸²à¸¡à¸„à¸§à¸²à¸¡à¸„à¸·à¸šà¸«à¸™à¹‰à¸²", summary_en: "A place for students to share concerns and ideas, with a way to follow progress.", body: "à¸£à¸§à¸šà¸£à¸§à¸¡à¸›à¸£à¸°à¹€à¸”à¹‡à¸™à¸”à¹‰à¸²à¸™à¸à¸²à¸£à¹€à¸£à¸µà¸¢à¸™ à¸­à¸²à¸„à¸²à¸£à¸ªà¸–à¸²à¸™à¸—à¸µà¹ˆ à¸ªà¸§à¸±à¸ªà¸”à¸´à¸à¸²à¸£ à¹à¸¥à¸°à¸à¸´à¸ˆà¸à¸£à¸£à¸¡ à¸žà¸£à¹‰à¸­à¸¡à¸›à¸£à¸°à¸ªà¸²à¸™à¸‡à¸²à¸™à¸à¸±à¸šà¸à¹ˆà¸²à¸¢à¸—à¸µà¹ˆà¹€à¸à¸µà¹ˆà¸¢à¸§à¸‚à¹‰à¸­à¸‡à¹à¸¥à¸°à¹à¸ˆà¹‰à¸‡à¸„à¸§à¸²à¸¡à¸„à¸·à¸šà¸«à¸™à¹‰à¸²à¹ƒà¸«à¹‰à¸œà¸¹à¹‰à¸ªà¹ˆà¸‡à¸—à¸£à¸²à¸š", body_en: "Collect learning, facilities, welfare, and activity concerns, coordinate with the relevant teams, and share progress with students.", status: "à¹à¸™à¸§à¸„à¸´à¸”à¹‚à¸„à¸£à¸‡à¸à¸²à¸£", status_en: "Project idea" },
    { title: "à¸à¸£à¸°à¸”à¸²à¸©à¸«à¹ˆà¸­à¸œà¹‰à¸²à¸­à¸™à¸²à¸¡à¸±à¸¢", title_en: "Sanitary product disposal supplies", category: "à¸ªà¸¸à¸‚à¸­à¸™à¸²à¸¡à¸±à¸¢à¹à¸¥à¸°à¸ªà¸´à¹ˆà¸‡à¹à¸§à¸”à¸¥à¹‰à¸­à¸¡", category_en: "Wellbeing", summary: "à¸žà¸´à¸ˆà¸²à¸£à¸“à¸²à¸§à¸±à¸ªà¸”à¸¸à¸—à¸µà¹ˆà¹€à¸«à¸¡à¸²à¸°à¸ªà¸¡à¸ªà¸³à¸«à¸£à¸±à¸šà¸ˆà¸¸à¸”à¸šà¸£à¸´à¸à¸²à¸£à¹ƒà¸™à¸«à¹‰à¸­à¸‡à¸™à¹‰à¸³", summary_en: "Consider suitable materials for selected restroom locations.", body: "à¸•à¸£à¸§à¸ˆà¸ªà¸­à¸šà¸§à¸±à¸ªà¸”à¸¸à¹à¸¥à¸°à¸‚à¸±à¹‰à¸™à¸•à¸­à¸™à¸—à¸µà¹ˆà¹€à¸«à¸¡à¸²à¸°à¸ªà¸¡à¸à¸±à¸šà¸ªà¸¸à¸‚à¸­à¸™à¸²à¸¡à¸±à¸¢à¸£à¹ˆà¸§à¸¡à¸à¸±à¸šà¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™ à¸à¹ˆà¸­à¸™à¸ˆà¸±à¸”à¹€à¸•à¸£à¸µà¸¢à¸¡à¹à¸¥à¸°à¸”à¸¹à¹à¸¥à¸ˆà¸¸à¸”à¸šà¸£à¸´à¸à¸²à¸£", body_en: "Review suitable materials and hygienic procedures with the school before setting up and maintaining the service.", status: "à¹à¸™à¸§à¸„à¸´à¸”à¹‚à¸„à¸£à¸‡à¸à¸²à¸£", status_en: "Project idea" },
    { title: "à¸„à¸¥à¸±à¸‡à¹à¸šà¹ˆà¸‡à¸›à¸±à¸™à¸Šà¸µà¸—à¸ªà¸£à¸¸à¸› Short Note", title_en: "Shared short-note library", category: "à¸à¸²à¸£à¹€à¸£à¸µà¸¢à¸™à¸£à¸¹à¹‰", category_en: "Learning", summary: "à¸£à¸§à¸šà¸£à¸§à¸¡à¸Šà¸µà¸—à¸ªà¸£à¸¸à¸›à¸ˆà¸²à¸à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¹€à¸žà¸·à¹ˆà¸­à¹à¸šà¹ˆà¸‡à¸›à¸±à¸™à¹à¸¥à¸°à¸—à¸šà¸—à¸§à¸™à¸šà¸—à¹€à¸£à¸µà¸¢à¸™", summary_en: "Collect and organize student-made notes for revision.", body: "à¹€à¸›à¸´à¸”à¸£à¸±à¸šà¸ªà¸£à¸¸à¸›à¸šà¸—à¹€à¸£à¸µà¸¢à¸™à¹ƒà¸™à¸£à¸¹à¸›à¹à¸šà¸šà¸”à¸´à¸ˆà¸´à¸—à¸±à¸¥ à¸•à¸£à¸§à¸ˆà¸ªà¸­à¸šà¸„à¸§à¸²à¸¡à¹€à¸«à¸¡à¸²à¸°à¸ªà¸¡ à¹à¸¥à¸°à¸ˆà¸±à¸”à¸«à¸¡à¸§à¸”à¸«à¸¡à¸¹à¹ˆà¸•à¸²à¸¡à¸£à¸°à¸”à¸±à¸šà¸Šà¸±à¹‰à¸™ à¸£à¸²à¸¢à¸§à¸´à¸Šà¸² à¹à¸¥à¸°à¸šà¸—à¹€à¸£à¸µà¸¢à¸™", body_en: "Collect digital study notes, review them for suitability, and organize them by grade, subject, and lesson.", status: "à¹à¸™à¸§à¸„à¸´à¸”à¹‚à¸„à¸£à¸‡à¸à¸²à¸£", status_en: "Project idea" },
    { title: "à¸”à¸¹à¹à¸¥à¸„à¸§à¸²à¸¡à¸ªà¸°à¸­à¸²à¸”à¸šà¸£à¸´à¹€à¸§à¸“à¸ˆà¸¸à¸”à¹€à¸•à¸´à¸¡à¸™à¹‰à¸³à¸”à¸·à¹ˆà¸¡", title_en: "Water station cleanliness", category: "à¸ªà¸¸à¸‚à¸­à¸™à¸²à¸¡à¸±à¸¢à¹à¸¥à¸°à¸ªà¸´à¹ˆà¸‡à¹à¸§à¸”à¸¥à¹‰à¸­à¸¡", category_en: "Wellbeing", summary: "à¸•à¸£à¸§à¸ˆà¸”à¸¹à¸„à¸§à¸²à¸¡à¸ªà¸°à¸­à¸²à¸”à¸‚à¸­à¸‡à¸•à¸¹à¹‰à¸à¸”à¸™à¹‰à¸³ à¸ˆà¸¸à¸”à¹€à¸•à¸´à¸¡à¸™à¹‰à¸³ à¹à¸¥à¸°à¸žà¸·à¹‰à¸™à¸—à¸µà¹ˆà¹‚à¸”à¸¢à¸£à¸­à¸š", summary_en: "Check the cleanliness of drinking-water stations and nearby areas.", body: "à¸•à¸£à¸§à¸ˆà¸ªà¸­à¸šà¸ˆà¸¸à¸”à¹€à¸•à¸´à¸¡à¸™à¹‰à¸³à¸­à¸¢à¹ˆà¸²à¸‡à¸ªà¸¡à¹ˆà¸³à¹€à¸ªà¸¡à¸­ à¸›à¸£à¸°à¸ªà¸²à¸™à¸‡à¸²à¸™à¹€à¸¡à¸·à¹ˆà¸­à¸žà¸šà¸­à¸¸à¸›à¸à¸£à¸“à¹Œà¸Šà¸³à¸£à¸¸à¸” à¹à¸¥à¸°à¸•à¸´à¸”à¸•à¸²à¸¡à¸à¸²à¸£à¸”à¸¹à¹à¸¥à¸£à¸±à¸à¸©à¸²à¸£à¹ˆà¸§à¸¡à¸à¸±à¸šà¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™", body_en: "Inspect water stations regularly, report damaged equipment, and coordinate maintenance with the school.", status: "à¹à¸™à¸§à¸„à¸´à¸”à¹‚à¸„à¸£à¸‡à¸à¸²à¸£", status_en: "Project idea" },
    { title: "à¸­à¸¸à¸›à¸à¸£à¸“à¹Œà¸Šà¹ˆà¸§à¸¢à¹€à¸à¹‡à¸šà¸ªà¸´à¹ˆà¸‡à¸‚à¸­à¸‡à¸šà¸£à¸´à¹€à¸§à¸“à¸ªà¸£à¸°à¸™à¹‰à¸³", title_en: "Poolside retrieval equipment", category: "à¸„à¸§à¸²à¸¡à¸›à¸¥à¸­à¸”à¸ à¸±à¸¢", category_en: "Safety", summary: "à¸žà¸´à¸ˆà¸²à¸£à¸“à¸²à¸­à¸¸à¸›à¸à¸£à¸“à¹Œà¸ªà¸³à¸«à¸£à¸±à¸šà¹€à¸à¹‡à¸šà¸ªà¸´à¹ˆà¸‡à¸‚à¸­à¸‡à¹‚à¸”à¸¢à¹„à¸¡à¹ˆà¹€à¸ªà¸µà¹ˆà¸¢à¸‡à¸¥à¸‡à¹„à¸›à¹ƒà¸™à¸™à¹‰à¸³", summary_en: "Consider safe equipment for retrieving objects without entering the water.", body: "à¸ªà¸³à¸£à¸§à¸ˆà¸žà¸·à¹‰à¸™à¸—à¸µà¹ˆà¹à¸¥à¸°à¸‚à¹‰à¸­à¸à¸³à¸«à¸™à¸”à¸”à¹‰à¸²à¸™à¸„à¸§à¸²à¸¡à¸›à¸¥à¸­à¸”à¸ à¸±à¸¢ à¹€à¸¥à¸·à¸­à¸à¸­à¸¸à¸›à¸à¸£à¸“à¹Œà¸—à¸µà¹ˆà¹€à¸«à¸¡à¸²à¸°à¸ªà¸¡ à¸žà¸£à¹‰à¸­à¸¡à¸§à¸´à¸˜à¸µà¹ƒà¸Šà¹‰à¹à¸¥à¸°à¸à¸²à¸£à¸ˆà¸±à¸”à¹€à¸à¹‡à¸šà¸—à¸µà¹ˆà¸Šà¸±à¸”à¹€à¸ˆà¸™", body_en: "Review the area and safety requirements, then select suitable equipment with clear use and storage instructions.", status: "à¹à¸™à¸§à¸„à¸´à¸”à¹‚à¸„à¸£à¸‡à¸à¸²à¸£", status_en: "Project idea" },
    { title: "à¸à¸´à¸ˆà¸à¸£à¸£à¸¡à¸«à¸¥à¸²à¸à¸«à¸¥à¸²à¸¢à¸ªà¸³à¸«à¸£à¸±à¸šà¸—à¸¸à¸à¸„à¸§à¸²à¸¡à¸ªà¸™à¹ƒà¸ˆ", title_en: "Activities for every interest", category: "à¸à¸´à¸ˆà¸à¸£à¸£à¸¡à¹‚à¸£à¸‡à¹€à¸£à¸µà¸¢à¸™", category_en: "School activities", summary: "à¸ªà¸™à¸±à¸šà¸ªà¸™à¸¸à¸™à¸à¸´à¸ˆà¸à¸£à¸£à¸¡à¸”à¹‰à¸²à¸™à¸§à¸´à¸Šà¸²à¸à¸²à¸£ à¸¨à¸´à¸¥à¸›à¸° à¹à¸¥à¸°à¸à¸µà¸¬à¸²à¹ƒà¸«à¹‰à¸„à¸£à¸­à¸šà¸„à¸¥à¸¸à¸¡à¸„à¸§à¸²à¸¡à¸ªà¸™à¹ƒà¸ˆà¸‚à¸­à¸‡à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™", summary_en: "Support academic, arts, and sports activities for a range of student interests.", body: "à¸ªà¸³à¸£à¸§à¸ˆà¸„à¸§à¸²à¸¡à¸ªà¸™à¹ƒà¸ˆà¸‚à¸­à¸‡à¸™à¸±à¸à¹€à¸£à¸µà¸¢à¸™à¹à¸¥à¸°à¸£à¹ˆà¸§à¸¡à¸§à¸²à¸‡à¹à¸œà¸™à¸à¸´à¸ˆà¸à¸£à¸£à¸¡à¸—à¸µà¹ˆà¹€à¸›à¸´à¸”à¹‚à¸­à¸à¸²à¸ªà¹ƒà¸«à¹‰à¸«à¸¥à¸²à¸¢à¸à¸¥à¸¸à¹ˆà¸¡à¹„à¸”à¹‰à¹€à¸‚à¹‰à¸²à¸£à¹ˆà¸§à¸¡", body_en: "Ask students about their interests and plan activities that welcome a wide range of participants.", status: "à¹à¸™à¸§à¸„à¸´à¸”à¹‚à¸„à¸£à¸‡à¸à¸²à¸£", status_en: "Project idea" }
  ];

  let language = localStorage.getItem("sc-language") === "en" ? "en" : "th";
  let revealObserver;
  const localized = (item,key) => language === "en" ? (item[`${key}_en`] || item[key] || "") : (item[key] || "");

  function animateOnScroll() {
    revealObserver?.disconnect();
    const targets = document.querySelectorAll(".hero-copy,.hero-visual,.principles-band > div,.section-heading,.value-card,.committee-card,.project-card,.news-card,.gallery-card,.contact-card");
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduceMotion) {
      targets.forEach(el => el.classList.add("is-visible"));
      return;
    }
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: "0px 0px -30px 0px" });
    targets.forEach((el,index) => {
      el.classList.add("reveal");
      el.style.setProperty("--reveal-delay",`${Math.min(index % 6,5) * 65}ms`);
      revealObserver.observe(el);
    });
  }

  function renderCommittees() {
    const grid = $("#committeeGrid");
    if (!grid) return;
    grid.innerHTML = committees.map((item,index) => {
      const icons = ["ear","users","lightbulb"];
      return `<article class="committee-card"><div class="committee-top"><span class="committee-symbol"><i data-lucide="${icons[index % 3]}" class="icon" aria-hidden="true"></i></span><span class="committee-order">${String(index+1).padStart(2,"0")} / TEAM</span></div><h3>${escapeHtml(localized(item,"name"))}</h3><p>${escapeHtml(localized(item,"description"))}</p></article>`;
    }).join("");
  }

  function renderProjects() {
    const grid = $("#projectGrid");
    if (!grid) return;
    grid.innerHTML = projects.map((item,index) => `<article class="project-card"><i data-lucide="sparkles" class="project-card-spark icon" aria-hidden="true"></i><div class="project-meta"><span class="project-index">PROJECT / ${String(index+1).padStart(2,"0")}</span><span class="project-category">${escapeHtml(localized(item,"category"))}</span></div><h3>${escapeHtml(localized(item,"title"))}</h3><p>${escapeHtml(localized(item,"summary"))}</p><div class="project-foot"><span class="project-status">${escapeHtml(localized(item,"status"))}</span><button class="project-link" type="button" data-project="${index}"><span>${escapeHtml(copy[language].readMore)}</span><i data-lucide="arrow-up-right" class="icon" aria-hidden="true"></i></button></div></article>`).join("");
    grid.querySelectorAll("[data-project]").forEach(button => button.addEventListener("click",() => showProject(projects[Number(button.dataset.project)])));
  }

  function renderNews() {
    const grid = $("#newsGrid");
    if (grid) grid.innerHTML = `<div class="news-empty">${escapeHtml(copy[language].noNews)}</div>`;
  }

  function renderGallery() {
    const grid = $("#galleryGrid");
    if (grid) grid.innerHTML = `<div class="content-empty">${escapeHtml(copy[language].noGallery)}</div>`;
  }

  function showProject(item) {
    if (!item) return;
    $("#projectDetail").innerHTML = `<span class="pill">${escapeHtml(localized(item,"category"))}</span><h2 id="projectDialogTitle">${escapeHtml(localized(item,"title"))}</h2><p class="project-dialog-summary">${escapeHtml(localized(item,"summary"))}</p><p class="project-dialog-body-copy">${escapeHtml(localized(item,"body"))}</p><span class="project-dialog-status">${escapeHtml(localized(item,"status"))}</span>`;
    $("#projectDialog").showModal();
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach(node => {
      const value = copy[language][node.dataset.i18n];
      if (value !== undefined) node.innerHTML = value;
    });
    const toggle = $("#languageToggle");
    if (toggle) toggle.textContent = language === "th" ? "EN" : "TH";
    menuToggle?.setAttribute("aria-label",language === "th" ? "à¹€à¸›à¸´à¸”à¹€à¸¡à¸™à¸¹à¹€à¸§à¹‡à¸šà¹„à¸‹à¸•à¹Œ" : "Open website menu");
    renderCommittees();
    renderProjects();
    renderNews();
    renderGallery();
    animateOnScroll();
    window.lucide?.createIcons?.();
  }

  const menuToggle = $("#menuToggle");
  const siteNav = $("#siteNav");
  const closeMenu = () => {
    if (!siteNav || !menuToggle) return;
    siteNav.hidden = true;
    menuToggle.setAttribute("aria-expanded","false");
  };
  menuToggle?.addEventListener("click",() => {
    const isOpen = siteNav?.hidden ?? true;
    if (siteNav) siteNav.hidden = !isOpen;
    menuToggle.setAttribute("aria-expanded",String(isOpen));
  });
  document.querySelectorAll("#siteNav a").forEach(link => link.addEventListener("click",closeMenu));
  document.addEventListener("click",event => {
    if (siteNav && !siteNav.hidden && !siteNav.contains(event.target) && !menuToggle?.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown",event => { if (event.key === "Escape") closeMenu(); });
  $("#languageToggle")?.addEventListener("click",() => {
    language = language === "th" ? "en" : "th";
    localStorage.setItem("sc-language",language);
    applyLanguage();
  });
  $("#year").textContent = String(new Date().getFullYear());
  applyLanguage();
})();