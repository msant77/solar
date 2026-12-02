/* Every reading of the system, in one place. The monitor loads this file and merges it with what each
   browser still holds, one entry per date and time (this file wins). To add readings: append rows here. */
window.SOLAR_LEITURAS = {
  "app": "solar-diario-v1",
  "updated": "2026-12-01T16:45",
  "rows": [
    {"id": "first-charge", "t": "2026-11-30T15:03", "sky": "cloud", "pvV": 42.3, "pvW": 125, "batV": 13.4, "batA": 9, "mode": "4.0", "soc": 28, "note": "Primeira carga. Watts e ampères aproximados (125+ e 9+)."},
    {"id": "rmx3qq9gxa1", "t": "2026-11-30T17:48", "sky": "cloud", "hill": true, "pvV": 41.2, "pvW": 47, "batA": 3.6, "temp": 27.2, "soc": 34, "inv": "off"},
    {"id": "phone-2026-12-01-0858", "t": "2026-12-01T08:58", "sky": "sun", "pvV": 40, "pvW": 500, "batV": 14.1, "batA": 36.5, "temp": 51.6, "soc": 48},
    {"id": "phone-2026-12-01-0948", "t": "2026-12-01T09:48", "sky": "sun", "pvV": 40.9, "pvW": 585, "batV": 14.2, "batA": 40.7, "temp": 62.8, "soc": 57},
    {"id": "r-2026-12-01-1010", "t": "2026-12-01T10:10", "sky": "mix", "pvV": 35.9, "pvW": 192, "batV": 13.7, "batA": 16, "temp": 51},
    {"id": "r-2026-12-01-1035", "t": "2026-12-01T10:35", "sky": "mix", "pvV": 41.2, "pvW": 650, "batV": 14.4, "batA": 45, "temp": 60, "soc": 65},
    {"id": "r-2026-12-01-1232", "t": "2026-12-01T12:32", "sky": "sun", "pvV": 39, "pvW": 572, "batV": 14.4, "batA": 38.9, "temp": 62.5, "soc": 84},
    {"id": "r-2026-12-01-1336", "t": "2026-12-01T13:36", "sky": "sun", "pvV": 40, "pvW": 550, "batV": 14.4, "batA": 38.4, "temp": 60, "soc": 95},
    {"id": "r-2026-12-01-1357", "t": "2026-12-01T13:57", "sky": "sun", "pvV": 45.2, "pvW": 173, "batV": 14.4, "batA": 10.7, "temp": 55.2, "soc": 98},
    {"id": "r-2026-12-01-1408", "t": "2026-12-01T14:08", "sky": "sun", "pvV": 46, "pvW": 62, "batV": 14.4, "batA": 4.1, "temp": 46.9, "soc": 100, "inv": "on", "invW": 22, "dev": ["starlink"]},
    {"id": "r-2026-12-01-1447", "t": "2026-12-01T14:47", "sky": "sun", "pvV": 46.5, "pvW": 35, "batV": 14.4, "batA": 2.4, "temp": 37, "soc": 100, "inv": "on", "invW": 20, "dev": ["starlink"]},
    {"id": "r-2026-12-01-1450", "t": "2026-12-01T14:50", "sky": "sun", "pvV": 46, "pvW": 63, "batV": 14.4, "batA": 4.4, "temp": 36, "soc": 100, "inv": "on", "invW": 50, "dev": ["starlink", "dell"]},
    {"id": "r-2026-12-01-1505", "t": "2026-12-01T15:05", "sky": "sun", "pvV": 46, "pvW": 95, "batV": 14.4, "batA": 6, "temp": 36, "soc": 100, "inv": "on", "invW": 78, "dev": ["starlink", "dell", "mac", "latitude"]},
    {"id": "r-2026-12-01-1642", "t": "2026-12-01T16:42", "hill": true, "pvV": 37.1, "pvW": 77.5, "batV": 14.3, "batA": 5.3, "temp": 34.4, "soc": 100, "inv": "on", "invW": 78, "dev": ["starlink", "mac", "dell", "latitude"]}
  ]
};
