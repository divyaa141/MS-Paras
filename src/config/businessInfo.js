/**
 * Centralized business profile and editable placeholders for M/S PARAS STONES.
 * Update the placeholder fields below with final verified showroom details.
 */
const businessInfo = {
  name: "M/S PARAS STONES",
  tagline: "Marbles • Granites • Tiles • UPVC Doors & Windows Solution",
  category: "Marble, Granite, Tiles and UPVC Doors & Windows",
  gstin: "20ALGPD5603D1Z0", // Observed on storefront signage; edit if updated

  // Verified phone numbers
  primaryPhone: "9835164152",
  alternatePhone: "9709241020",
  countryCode: "+91",

  // Configurable WhatsApp settings — choose which number handles WhatsApp enquiries
  whatsapp: {
    // Set to primaryPhone ("9835164152") or alternatePhone ("9709241020"), or custom digits
    numberWithCountryCode: "919835164152",
    displayNumber: "9835164152",
    isConfigured: true,
    note: "Configurable in src/config/businessInfo.js (currently set to primary contact; update if WhatsApp is on the alternate number).",
    defaultMessage:
      "Hello M/S PARAS STONES, I would like to enquire about your Marble, Granite, Tiles, and UPVC Doors & Windows collection.",
  },

  // Verified showroom location
  address: {
    isPlaceholder: false,
    line1: "M/S PARAS STONES",
    cityStatePin: "View showroom location on Google Maps",
    displayText: "M/S PARAS STONES — Google Maps location",
  },

  email: {
    isPlaceholder: true,
    value: "",
    displayText: "[Add Official Email Address]",
  },

  hours: {
    isPlaceholder: false,
    displayText: "Open 24 hours",
  },

  googleMaps: {
    isPlaceholder: false,
    embedUrl:
      "https://www.google.com/maps?q=24.4625671,85.5890025&z=17&output=embed",
    directionsUrl: "https://maps.app.goo.gl/PE2M6SqobZ9CGWc16",
    placeholderLabel:
      "Open the M/S PARAS STONES showroom location in Google Maps.",
  },
};

export function getTelHref(phone) {
  return `tel:${businessInfo.countryCode}${phone}`;
}

export function getWhatsAppHref(customMessage) {
  const text = encodeURIComponent(
    customMessage || businessInfo.whatsapp.defaultMessage
  );
  return `https://wa.me/${businessInfo.whatsapp.numberWithCountryCode}?text=${text}`;
}

export default businessInfo;
