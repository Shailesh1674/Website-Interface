const translations = {
  en: {
    home: "Home", about: "About", contact: "Contact", location: "Location",
    title: "Village with Bonds and Relations",
    subtitle: "Not a farm or resort, but a home for those who have no village.",
    "proverb-title": "Proverbs & Beliefs",
    proverb1: "A village is not made of houses, but of hearts.",
    proverb2: "At KARM Agro Farm, we build families, not just farms.",
    "contact-title": "Contact Us",
    "location-title": "Our Location"
  },
  hi: {
    home: "होम", about: "हमारे बारे में", contact: "संपर्क करें", location: "स्थान",
    title: "रिश्तों और बंधनों का गांव",
    subtitle: "न फार्म, न रिसॉर्ट, जिनके पास गांव नहीं, उनके लिए घर।",
    "proverb-title": "सूक्तियाँ और विश्वास",
    proverb1: "गांव घरों से नहीं, दिलों से बनता है।",
    proverb2: "कर्म एग्रो फार्म में हम परिवार बनाते हैं, सिर्फ खेत नहीं।",
    "contact-title": "संपर्क करें",
    "location-title": "हमारा स्थान"
  },
  mr: {
    home: "मुख्यपृष्ठ", about: "आमच्याबद्दल", contact: "संपर्क करा", location: "ठिकाण",
    title: "नात्यांच्या आणि बंधांच्या गावा",
    subtitle: "फार्म किंवा रिसॉर्ट नाही, ज्यांना गाव नाही त्यांच्यासाठी आपले घर.",
    "proverb-title": "म्हणी आणि श्रद्धा",
    proverb1: "गाव घरे नसून, माणसांच्या मनांनी बनतो.",
    proverb2: "कर्म अ‍ॅग्रो फार्ममध्ये आम्ही कुटुंबे घडवतो, फक्त शेती नाही.",
    "contact-title": "संपर्क करा",
    "location-title": "आमचे ठिकाण"
  }
};

document.getElementById("languageSwitcher").addEventListener("change", (e) => {
  const lang = e.target.value;
  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    el.textContent = translations[lang][key];
  });
});

