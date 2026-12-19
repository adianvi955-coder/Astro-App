import * as Astronomy from "astronomy-engine";

const PLANETS = [
  ["Sun", Astronomy.Body.Sun],
  ["Moon", Astronomy.Body.Moon],
  ["Mercury", Astronomy.Body.Mercury],
  ["Venus", Astronomy.Body.Venus],
  ["Mars", Astronomy.Body.Mars],
  ["Jupiter", Astronomy.Body.Jupiter],
  ["Saturn", Astronomy.Body.Saturn],
  ["Uranus", Astronomy.Body.Uranus],
  ["Neptune", Astronomy.Body.Neptune],
  ["Pluto", Astronomy.Body.Pluto],
];

const SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer",
  "Leo", "Virgo", "Libra", "Scorpio",
  "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

// Approximate Lahiri ayanamsa.
function getAyanamsa(date) {
  const year = date.getUTCFullYear();
  const days =
    (date.getTime() - Date.UTC(year, 0, 1)) / 86400000;

  const decimalYear = year + days / 365.2422;

  return 23.85675 + (decimalYear - 2000) * 0.013968;
}

// Geocentric tropical longitude (Earth se dikhne wali position)
function getTropicalLongitude(body, date) {
  const vec = Astronomy.GeoVector(body, date, true);
  const rot = Astronomy.Rotation_EQJ_ECT(date);
  const ecl = Astronomy.RotateVector(rot, vec);
  return Astronomy.SphereFromVector(ecl).lon;
}

export function calculatePlanetaryPositions(utcDate) {
  if (!(utcDate instanceof Date) || Number.isNaN(utcDate.getTime())) {
    throw new Error("Invalid birth date or time.");
  }

  const ayanamsa = getAyanamsa(utcDate);

  return PLANETS.map(([name, body]) => {
    const tropicalLongitude = getTropicalLongitude(body, utcDate);

    const siderealLongitude =
      (tropicalLongitude - ayanamsa + 360) % 360;

    const signIndex = Math.floor(siderealLongitude / 30);
    const degree = siderealLongitude % 30;

    return {
      name,
      longitude: siderealLongitude,
      sign: SIGNS[signIndex],
      degree: Number(degree.toFixed(2)),
    };
  });
}

export function getCurrentCosmicData(date = new Date()) {
  const planets = calculatePlanetaryPositions(date);

  return {
    date,
    planets,
    sun: planets.find((p) => p.name === "Sun"),
    moon: planets.find((p) => p.name === "Moon"),
  };
}
function toRad(d) {
  return (d * Math.PI) / 180;
}

function toDeg(r) {
  return (r * 180) / Math.PI;
}

function signInfo(longitude) {
  const lon = ((longitude % 360) + 360) % 360;
  const signIndex = Math.floor(lon / 30);
  return {
    longitude: lon,
    signIndex,
    sign: SIGNS[signIndex],
    degree: Number((lon % 30).toFixed(2)),
  };
}

function centuriesSinceJ2000(date) {
  const jd = date.getTime() / 86400000 + 2440587.5;
  return (jd - 2451545) / 36525;
}

// Lagna (Ascendant), sidereal
export function calculateAscendant(utcDate, latitude, longitude) {
  const gstHours = Astronomy.SiderealTime(utcDate);
  const lstDeg = ((((gstHours + longitude / 15) % 24) + 24) % 24) * 15;

  const T = centuriesSinceJ2000(utcDate);
  const eps = toRad(23.4392911 - 0.0130042 * T);
  const ramc = toRad(lstDeg);
  const phi = toRad(latitude);

  const asc = toDeg(
    Math.atan2(
      Math.cos(ramc),
      -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))
    )
  );

  return { name: "Ascendant", ...signInfo(asc - getAyanamsa(utcDate)) };
}

// Rahu / Ketu (mean node), sidereal
export function calculateNodes(utcDate) {
  const T = centuriesSinceJ2000(utcDate);
  const omega = 125.0445479 - 1934.1362891 * T;
  const ayanamsa = getAyanamsa(utcDate);

  return [
    { name: "Rahu", ...signInfo(omega - ayanamsa) },
    { name: "Ketu", ...signInfo(omega + 180 - ayanamsa) },
  ];
}