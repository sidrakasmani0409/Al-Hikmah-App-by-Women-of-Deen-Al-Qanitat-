import type { AsrMadhab, PrayerTimeInfo } from '../types';

export const MUMBAI_COORDS = {
  lat: 19.076,
  lng: 72.8777,
  tzOffsetHours: 5.5,
};

export const HIJRI_MONTHS = [
  'Muharram',
  'Safar',
  'Rabi‘ al-Awwal',
  'Rabi‘ al-Thani',
  'Jumada al-Ula',
  'Jumada al-Thani',
  'Rajab',
  'Sha‘ban',
  'Ramadan',
  'Shawwal',
  'Dhu al-Qi‘dah',
  'Dhu al-Hijjah',
];

export function getISTParts(date: Date = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
  });
  const parts = fmt.formatToParts(date);
  const map: Record<string, string> = {};
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = p.value;
  }
  return {
    weekday: map.weekday || 'Sun',
    year: parseInt(map.year || '2026', 10),
    month: parseInt(map.month || '1', 10),
    day: parseInt(map.day || '1', 10),
    hour: parseInt(map.hour || '0', 10),
    minute: parseInt(map.minute || '0', 10),
    second: parseInt(map.second || '0', 10),
  };
}

export function getDayOfYearIST(date: Date = new Date()): number {
  const p = getISTParts(date);
  const current = Date.UTC(p.year, p.month - 1, p.day);
  const start = Date.UTC(p.year, 0, 0);
  return Math.floor((current - start) / 86400000);
}

// Kuwaiti/Tabular civil Hijri conversion adjusted with moon-sighting offset
export function gregorianToHijri(date: Date, offsetDays: number): { day: number; month: number; year: number; monthName: string } {
  const shifted = new Date(date.getTime() + offsetDays * 86400000);
  const p = getISTParts(shifted);
  let y = p.year;
  let m = p.month;
  const d = p.day;

  if (m < 3) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524;

  const l0 = jd - 1948440 + 10632;
  const n = Math.floor((l0 - 1) / 10631);
  const l1 = l0 - 10631 * n + 354;
  const j =
    Math.floor((10985 - l1) / 5316) * Math.floor((50 * l1) / 17719) +
    Math.floor(l1 / 5670) * Math.floor((43 * l1) / 15238);
  const l2 =
    l1 -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const hMonth = Math.floor((24 * l2) / 709);
  const hDay = l2 - Math.floor((709 * hMonth) / 24);
  const hYear = 30 * n + j - 30;

  return {
    day: hDay,
    month: hMonth,
    year: hYear,
    monthName: HIJRI_MONTHS[hMonth - 1] || 'Muharram',
  };
}

export function formatGregorianIST(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function isJummahWindow(date: Date = new Date()): boolean {
  const p = getISTParts(date);
  const mins = p.hour * 60 + p.minute;
  // Thursday Maghrib (~18:00 IST) through Friday Sunset (~18:20 IST)
  if (p.weekday === 'Thu' && mins >= 18 * 60) return true;
  if (p.weekday === 'Fri' && mins <= 18 * 60 + 20) return true;
  return false;
}

export function getRamadanCountdown(date: Date, offsetDays: number): {
  mode: 'toRamadan' | 'toEid';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  targetYear: number;
} {
  const currentHijri = gregorianToHijri(date, offsetDays);
  const isRamadan = currentHijri.month === 9;
  const targetMonth = isRamadan ? 10 : 9;
  const targetYear = currentHijri.month > 9 || (isRamadan && targetMonth === 9) ? currentHijri.year + 1 : currentHijri.year;

  // Approximate target Gregorian timestamp by scanning forward up to 370 days
  const probe = new Date(date.getTime());
  probe.setUTCHours(0, 0, 0, 0);
  let targetDate = new Date(date.getTime() + 30 * 86400000);
  for (let i = 0; i <= 370; i++) {
    const candidate = new Date(probe.getTime() + i * 86400000);
    const h = gregorianToHijri(candidate, offsetDays);
    if (h.year === targetYear && h.month === targetMonth && h.day === 1) {
      targetDate = candidate;
      break;
    }
  }
  // Set target to 00:00 IST
  const diff = Math.max(0, targetDate.getTime() - date.getTime() - 5.5 * 3600000);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  return {
    mode: isRamadan ? 'toEid' : 'toRamadan',
    days,
    hours,
    minutes,
    seconds,
    targetYear,
  };
}

// Offline solar calculation for Mumbai (Karachi method: Fajr 18°, Isha 18°)
function degToRad(d: number) {
  return (d * Math.PI) / 180;
}
function radToDeg(r: number) {
  return (r * 180) / Math.PI;
}

function formatMinutes(totalMin: number): string {
  const norm = ((Math.round(totalMin) % 1440) + 1440) % 1440;
  const h24 = Math.floor(norm / 60);
  const m = norm % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

export function calculateMumbaiPrayerTimes(date: Date = new Date(), madhab: AsrMadhab = 'hanafi'): PrayerTimeInfo[] {
  const dayOfYear = getDayOfYearIST(date);
  const lat = degToRad(MUMBAI_COORDS.lat);

  const b = (2 * Math.PI * (dayOfYear - 81)) / 364;
  const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b); // minutes
  const decl = degToRad(23.45 * Math.sin(degToRad((360 / 365) * (dayOfYear - 81))));

  const solarNoon = 720 - 4 * MUMBAI_COORDS.lng - eot + MUMBAI_COORDS.tzOffsetHours * 60;

  const hourAngle = (angleDeg: number) => {
    const cosH =
      (Math.sin(degToRad(angleDeg)) - Math.sin(lat) * Math.sin(decl)) /
      (Math.cos(lat) * Math.cos(decl));
    const clamped = Math.max(-1, Math.min(1, cosH));
    return radToDeg(Math.acos(clamped)) * 4; // minutes
  };

  const fajrHA = hourAngle(-18);
  const sunriseHA = hourAngle(-0.833);
  const ishaHA = hourAngle(-18);

  const shadowFactor = madhab === 'hanafi' ? 2 : 1;
  const asrAngle = radToDeg(Math.atan(1 / (shadowFactor + Math.tan(Math.abs(lat - decl)))));
  const asrHA = hourAngle(asrAngle);

  const fajr = solarNoon - fajrHA;
  const sunrise = solarNoon - sunriseHA;
  const dhuhr = solarNoon + 2; // slight safety margin past zenith
  const asr = solarNoon + asrHA;
  const maghrib = solarNoon + sunriseHA + 1;
  const isha = solarNoon + ishaHA;

  return [
    { name: 'Fajr', minutes: Math.round(fajr), formatted: formatMinutes(fajr) },
    { name: 'Sunrise', minutes: Math.round(sunrise), formatted: formatMinutes(sunrise) },
    { name: 'Dhuhr', minutes: Math.round(dhuhr), formatted: formatMinutes(dhuhr) },
    { name: 'Asr', minutes: Math.round(asr), formatted: formatMinutes(asr) },
    { name: 'Maghrib', minutes: Math.round(maghrib), formatted: formatMinutes(maghrib) },
    { name: 'Isha', minutes: Math.round(isha), formatted: formatMinutes(isha) },
  ];
}

export function getNextPrayerCountdown(prayers: PrayerTimeInfo[], date: Date = new Date()) {
  const p = getISTParts(date);
  const nowMin = p.hour * 60 + p.minute;
  const upcoming = prayers.filter((x) => x.name !== 'Sunrise' && x.minutes > nowMin);
  const target = upcoming[0] || prayers[0];
  let diffMin = target.minutes - nowMin;
  if (diffMin <= 0) diffMin += 1440;
  const hrs = Math.floor(diffMin / 60);
  const mins = diffMin % 60;
  return {
    name: target.name,
    time: target.formatted,
    countdown: `${hrs}h ${mins}m`,
  };
}

// Qiblah bearing from Mumbai to Kaaba (21.4225° N, 39.8262° E)
export function getMumbaiQiblahBearing(): number {
  const lat1 = degToRad(MUMBAI_COORDS.lat);
  const lon1 = degToRad(MUMBAI_COORDS.lng);
  const lat2 = degToRad(21.4225);
  const lon2 = degToRad(39.8262);
  const dLon = lon2 - lon1;
  const y = Math.sin(dLon) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
  return Math.round((radToDeg(Math.atan2(y, x)) + 360) % 360);
}
