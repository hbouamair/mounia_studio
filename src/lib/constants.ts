/** Internal booking page - use this for all "Réserver" / "Book" links */
export const BOOKING_URL = "/reservation";

/** @deprecated Use BOOKING_URL — kept for older Picktime-era components. */
export const PICKTIME_BOOKING_URL = BOOKING_URL;

/** @deprecated Legacy Picktime widget image — kept so old components still compile. */
export const PICKTIME_BUTTON_IMAGE = "/logo.png";

/**
 * Base path for the full site while coming soon is active.
 * Set to "" when launching publicly at root.
 */
export const BASE_PATH = "";

/** Homepage URL — always use this for "Accueil" / logo links (never empty string). */
export const HOME_URL = BASE_PATH || "/";

/** Set to true to show Coming Soon at / and hide public routes */
export const COMING_SOON = false;

/** WhatsApp — country code + number, no + or spaces */
export const WHATSAPP_NUMBER = "212663273503";

export const CONTACT_PHONE_DISPLAY = "+212 663 273 503";
export const CONTACT_PHONE_TEL = "+212663273503";
export const CONTACT_EMAIL = "rjstudiomaroc@gmail.com";
export const CONTACT_ADDRESS =
  "Angle rue Ennahas Annahoui et rue Al Khalil, Maarif, Casablanca";
/** Google Maps query — lat,lng for precise pin */
export const CONTACT_MAP_QUERY = "33.580389,-7.635439";
export const OPENING_HOURS_DISPLAY = "Lun-Dim · 8h-22h";

/** RJ Studio on Instagram */
export const INSTAGRAM_URL = "https://www.instagram.com/rjstudio.ma/";

/**
 * First date clients can book (inclusive).
 * Calendar and API reject earlier dates; after this day passes, booking from "today" resumes.
 */
export const FIRST_BOOKABLE_DATE = "2026-09-01";

/**
 * Last date clients can book (inclusive).
 * Calendar navigation and API reject later dates.
 */
export const LAST_BOOKABLE_DATE = "2027-12-31";
