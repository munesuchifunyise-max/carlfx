import { CityStat } from './types';

// Configuration
export const WELTRADE_AFFILIATE_LINK = "https://track.gowt.me/visit/?bta=37033&brand=weltrade";
export const TELEGRAM_GROUP_LINK = "https://t.me/carlsmcforex";
export const WHATSAPP_NUMBER = "263770000000";

/** 
 * LAUNCH TIP: 
 * If you want to receive leads in your Email or Google Sheets, 
 * paste a Webhook URL from Zapier, Make.com, or Formspree below.
 */
export const LEAD_WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/25809045/uaxt9tv/"; 

// Initial Leaderboard Data (Exclusive to Zimbabwe)
// Reset to low numbers for a fresh launch
export const INITIAL_CITY_STATS: CityStat[] = [
  { name: 'Harare', votes: 24, target: 100 },
  { name: 'Bulawayo', votes: 18, target: 100 },
  { name: 'Gweru', votes: 12, target: 100 },
  { name: 'Mutare', votes: 7, target: 100 },
  { name: 'Kwekwe', votes: 5, target: 100 },
  { name: 'Masvingo', votes: 3, target: 100 },
];

export const MAJOR_CITIES = [
  "Harare", "Bulawayo", "Chitungwiza", "Mutare", "Epworth", "Gweru", "Kwekwe", "Kadoma", 
  "Masvingo", "Chinhoyi", "Norton", "Marondera", "Ruwa", "Chegutu", "Zvishavane", "Bindura", 
  "Beitbridge", "Redcliff", "Victoria Falls", "Hwange", "Rusape", "Chiredzi", "Kariba", 
  "Karoi", "Gokwe", "Chipinge", "Shurugwi", "Gwanda", "Mashava", "Chivhu", "Shamva", 
  "Mazowe", "Glendale", "Banket", "Mutoko", "Murewa", "Inyathi", "Mvurwi", "Penhalonga", 
  "Nyanga", "Plumtree", "Binga", "Lupane", "Nkayi", "Filabusi", "Esigodini", "Chimanimani",
  "Mount Darwin", "Mvuma", "Gutu", "Murambinda", "Headlands", "Dema", "Beatrice", "Checheche",
  "Chivhu", "Triangle", "Macheke", "Centenary", "Concession", "Figtree", "Hauna"
];