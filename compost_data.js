// Glitter Pilots Dashboard — Compost site usage (vendor pickup log)
// Auto-generated 2027-01-02 by compost_refresh.js — do not hand-edit.
// Source: Bennett Compost — Commercial Weight Tracking (vendor Google Sheet)
// 184 pickups, 2026-04-01 → 2026-12-31, 5 sites, 3 flags

const COMPOST_DATA = {
 "asOf": "2026-12-31",
 "generated": "2027-01-02",
 "source": "Bennett Compost — Commercial Weight Tracking (vendor Google Sheet)",
 "binGallons": 32,
 "lbsPerGallon": 4,
 "params": {
  "RECENT_N": 3,
  "BASELINE_N": 8,
  "MIN_BASELINE": 4,
  "DROP_RATIO": 0.6,
  "NETWORK_ADJ": 0.75,
  "MISSED_DAYS": 10,
  "FULL_OF_RECENT": 2
 },
 "network": {
  "ratio": 1,
  "weekGallons": 80,
  "weekLbs": 320,
  "weekPickups": 4
 },
 "sites": [
  {
   "key": "christian",
   "label": "901 Christian St",
   "code": "2100Christian",
   "note": null,
   "day": "Fri",
   "first": "2026-04-03",
   "last": "2026-12-31",
   "lastStatus": "pickup",
   "lastGallons": 32,
   "lastVisit": "2026-12-31",
   "pickups": 39,
   "skips": 1,
   "empties": 3,
   "fulls": 8,
   "gallons": 584,
   "lbs": 2336,
   "recentN": 3,
   "recentAvg": 24,
   "baselineN": 8,
   "baselineAvg": 9,
   "ratio": 2.67,
   "recentFulls": 2
  },
  {
   "key": "kimball",
   "label": "1901 Kimball St",
   "code": "1900Kimball",
   "note": null,
   "day": "Fri",
   "first": "2026-04-03",
   "last": "2026-12-25",
   "lastStatus": "pickup",
   "lastGallons": 24,
   "lastVisit": "2026-12-25",
   "pickups": 39,
   "skips": 0,
   "empties": 0,
   "fulls": 5,
   "gallons": 656,
   "lbs": 2624,
   "recentN": 3,
   "recentAvg": 13.3,
   "baselineN": 8,
   "baselineAvg": 17,
   "ratio": 0.78,
   "recentFulls": 0
  },
  {
   "key": "uber",
   "label": "840 N Uber St",
   "code": "1900Parrish",
   "note": null,
   "day": "Wed",
   "first": "2026-04-01",
   "last": "2026-12-30",
   "lastStatus": "pickup",
   "lastGallons": 8,
   "lastVisit": "2026-12-30",
   "pickups": 40,
   "skips": 0,
   "empties": 0,
   "fulls": 4,
   "gallons": 536,
   "lbs": 2144,
   "recentN": 3,
   "recentAvg": 13.3,
   "baselineN": 8,
   "baselineAvg": 14,
   "ratio": 0.95,
   "recentFulls": 0
  },
  {
   "key": "green",
   "label": "1501 Green St",
   "code": "1500Green",
   "note": null,
   "day": "Mon",
   "first": "2026-04-20",
   "last": "2026-12-28",
   "lastStatus": "pickup",
   "lastGallons": 8,
   "lastVisit": "2026-12-28",
   "pickups": 37,
   "skips": 0,
   "empties": 0,
   "fulls": 1,
   "gallons": 336,
   "lbs": 1344,
   "recentN": 3,
   "recentAvg": 8,
   "baselineN": 8,
   "baselineAvg": 9,
   "ratio": 0.89,
   "recentFulls": 0
  },
  {
   "key": "latona",
   "label": "1227 Latona St",
   "code": "1200Latona",
   "note": "Morgan's bin",
   "day": "Tue",
   "first": "2026-06-23",
   "last": "2026-12-29",
   "lastStatus": "pickup",
   "lastGallons": 32,
   "lastVisit": "2026-12-29",
   "pickups": 28,
   "skips": 0,
   "empties": 0,
   "fulls": 4,
   "gallons": 416,
   "lbs": 1664,
   "recentN": 3,
   "recentAvg": 29.3,
   "baselineN": 8,
   "baselineAvg": 19,
   "ratio": 1.54,
   "recentFulls": 2
  }
 ],
 "pickups": [
  {
   "site": "uber",
   "date": "2026-04-01",
   "status": "pickup",
   "gallons": 24,
   "lbs": 96,
   "desc": "3/4 full"
  },
  {
   "site": "christian",
   "date": "2026-04-03",
   "status": "empty",
   "gallons": 0,
   "lbs": 0,
   "desc": "empty"
  },
  {
   "site": "kimball",
   "date": "2026-04-03",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "uber",
   "date": "2026-04-08",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "christian",
   "date": "2026-04-10",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "kimball",
   "date": "2026-04-10",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "uber",
   "date": "2026-04-15",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "christian",
   "date": "2026-04-17",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "kimball",
   "date": "2026-04-17",
   "status": "pickup",
   "gallons": 24,
   "lbs": 96,
   "desc": "3/4 full"
  },
  {
   "site": "green",
   "date": "2026-04-20",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "uber",
   "date": "2026-04-22",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "christian",
   "date": "2026-04-24",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-04-24",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "green",
   "date": "2026-04-27",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-04-29",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "christian",
   "date": "2026-05-01",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "kimball",
   "date": "2026-05-01",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "green",
   "date": "2026-05-04",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-05-06",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "christian",
   "date": "2026-05-08",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "kimball",
   "date": "2026-05-08",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-05-11",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-05-13",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-05-15",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "kimball",
   "date": "2026-05-15",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "green",
   "date": "2026-05-18",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-05-20",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "christian",
   "date": "2026-05-22",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-05-22",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "green",
   "date": "2026-05-26",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-05-27",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "christian",
   "date": "2026-05-29",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-05-29",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "green",
   "date": "2026-06-01",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-06-03",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-06-05",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-06-05",
   "status": "pickup",
   "gallons": 24,
   "lbs": 96,
   "desc": "3/4 full"
  },
  {
   "site": "green",
   "date": "2026-06-08",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "uber",
   "date": "2026-06-10",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-06-12",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "kimball",
   "date": "2026-06-12",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-06-15",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-06-17",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-06-19",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "kimball",
   "date": "2026-06-19",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-06-22",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-06-23",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-06-24",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-06-26",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-06-26",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-06-29",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-06-30",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-07-01",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-07-03",
   "status": "pickup",
   "gallons": 24,
   "lbs": 96,
   "desc": "3/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-07-03",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "green",
   "date": "2026-07-06",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-07-07",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-07-08",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-07-10",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-07-10",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "green",
   "date": "2026-07-13",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-07-14",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-07-15",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-07-17",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "kimball",
   "date": "2026-07-17",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "green",
   "date": "2026-07-20",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-07-21",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-07-22",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-07-24",
   "status": "pickup",
   "gallons": 24,
   "lbs": 96,
   "desc": "3/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-07-24",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-07-27",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-07-28",
   "status": "pickup",
   "gallons": 24,
   "lbs": 96,
   "desc": "3/4 full"
  },
  {
   "site": "uber",
   "date": "2026-07-29",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-07-31",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "kimball",
   "date": "2026-07-31",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-08-03",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-08-04",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-08-05",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-08-07",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "kimball",
   "date": "2026-08-07",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "green",
   "date": "2026-08-10",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-08-11",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-08-12",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-08-14",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "kimball",
   "date": "2026-08-14",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "green",
   "date": "2026-08-17",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-08-18",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-08-19",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-08-21",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "kimball",
   "date": "2026-08-21",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-08-24",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-08-25",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-08-26",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-08-28",
   "status": "skip",
   "gallons": 0,
   "lbs": 0,
   "desc": "Skip"
  },
  {
   "site": "kimball",
   "date": "2026-08-28",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-08-31",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-09-01",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-09-02",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-09-04",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-09-04",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-09-08",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-09-08",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "uber",
   "date": "2026-09-09",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-09-11",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-09-11",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-09-14",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-09-15",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "uber",
   "date": "2026-09-16",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "christian",
   "date": "2026-09-18",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-09-18",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-09-21",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-09-22",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-09-23",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-09-25",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "kimball",
   "date": "2026-09-25",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-09-28",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-09-29",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-09-30",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "christian",
   "date": "2026-10-02",
   "status": "empty",
   "gallons": 0,
   "lbs": 0,
   "desc": "0"
  },
  {
   "site": "kimball",
   "date": "2026-10-02",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "green",
   "date": "2026-10-05",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-10-06",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-10-07",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-10-09",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-10-09",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-10-12",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-10-13",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-10-14",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "christian",
   "date": "2026-10-16",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-10-16",
   "status": "pickup",
   "gallons": 24,
   "lbs": 96,
   "desc": "3/4 full"
  },
  {
   "site": "green",
   "date": "2026-10-19",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "latona",
   "date": "2026-10-20",
   "status": "pickup",
   "gallons": 24,
   "lbs": 96,
   "desc": "3/4 full"
  },
  {
   "site": "uber",
   "date": "2026-10-21",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-10-23",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-10-23",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-10-26",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-10-27",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-10-28",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-10-30",
   "status": "pickup",
   "gallons": 24,
   "lbs": 96,
   "desc": "3/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-10-30",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-11-02",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-11-03",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "uber",
   "date": "2026-11-04",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "christian",
   "date": "2026-11-06",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-11-06",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-11-09",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-11-10",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "uber",
   "date": "2026-11-11",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-11-13",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-11-13",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-11-16",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-11-17",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "uber",
   "date": "2026-11-18",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-11-20",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-11-20",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-11-23",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-11-24",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "uber",
   "date": "2026-11-25",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "christian",
   "date": "2026-11-27",
   "status": "empty",
   "gallons": 0,
   "lbs": 0,
   "desc": "empty"
  },
  {
   "site": "kimball",
   "date": "2026-11-27",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-11-30",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-12-01",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "uber",
   "date": "2026-12-02",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "christian",
   "date": "2026-12-04",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-12-04",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "green",
   "date": "2026-12-07",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-12-08",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "uber",
   "date": "2026-12-09",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "christian",
   "date": "2026-12-11",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-12-11",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "green",
   "date": "2026-12-14",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-12-15",
   "status": "pickup",
   "gallons": 24,
   "lbs": 96,
   "desc": "3/4 full"
  },
  {
   "site": "uber",
   "date": "2026-12-16",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "christian",
   "date": "2026-12-18",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "kimball",
   "date": "2026-12-18",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "green",
   "date": "2026-12-21",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-12-22",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "uber",
   "date": "2026-12-23",
   "status": "pickup",
   "gallons": 16,
   "lbs": 64,
   "desc": "1/2 full"
  },
  {
   "site": "christian",
   "date": "2026-12-25",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "kimball",
   "date": "2026-12-25",
   "status": "pickup",
   "gallons": 24,
   "lbs": 96,
   "desc": "3/4 full"
  },
  {
   "site": "green",
   "date": "2026-12-28",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "latona",
   "date": "2026-12-29",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  },
  {
   "site": "uber",
   "date": "2026-12-30",
   "status": "pickup",
   "gallons": 8,
   "lbs": 32,
   "desc": "1/4 full"
  },
  {
   "site": "christian",
   "date": "2026-12-31",
   "status": "pickup",
   "gallons": 32,
   "lbs": 128,
   "desc": "1 full"
  }
 ],
 "flags": [
  {
   "site": "christian",
   "level": "capacity",
   "kind": "full",
   "text": "Full bin on 2 of the last 3 pickups — at capacity; overflow invites contamination"
  },
  {
   "site": "latona",
   "level": "capacity",
   "kind": "full",
   "text": "Full bin on 2 of the last 3 pickups — at capacity; overflow invites contamination"
  },
  {
   "site": "uber",
   "level": "watch",
   "kind": "dip",
   "text": "Light pickup on Dec 30: 8 gal vs 14 gal usual — one reading, watch next week"
  }
 ],
 "issues": [
  "1227 Latona St 9/1/2026: description \"1/4 full\" ≠ 16 gal — using the gallons column",
  "840 N Uber St 6/24/2026: description \"1/4 full\" ≠ 16 gal — using the gallons column"
 ]
};
if (typeof module !== 'undefined') module.exports = COMPOST_DATA;
