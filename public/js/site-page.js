import { updateAuthNav } from "./auth.js?v=nav-stable-1";
import { initCurrencySelector } from "./currency.js?v=nav-stable-1";
import { applyTranslations, initLanguageSelector } from "./i18n.js?v=nav-stable-1";

initCurrencySelector();
initLanguageSelector();
applyTranslations();
updateAuthNav();



