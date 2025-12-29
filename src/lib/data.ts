export type BusTime = {
  time: string;
  notes?: string;
};

export type BusRoute = {
  destination: string;
  destinationKey: string;
  times: BusTime[];
};

export const busSchedule: BusRoute[] = [
  {
    destination: "Panaji",
    destinationKey: "panaji",
    times: [{ time: "06:45" }, { time: "06:45" }],
  },
  {
    destination: "Hubballi",
    destinationKey: "hubballi",
    times: [{ time: "07:30" }, { time: "07:30" }],
  },
  {
    destination: "Mangaluru",
    destinationKey: "mangaluru",
    times: [
      { time: "08:00" }, { time: "08:40" }, { time: "09:10" }, { time: "09:50" },
      { time: "10:00" }, { time: "10:30" }, { time: "11:00" }, { time: "11:10" },
      { time: "11:20" }, { time: "11:30" }, { time: "12:20" }, { time: "12:40" },
      { time: "13:15" }, { time: "14:15" }, { time: "14:40" }, { time: "15:00" },
      { time: "15:15" }, { time: "16:30" }, { time: "16:45" }, { time: "17:30" },
      { time: "18:00" }, { time: "18:30" }, { time: "19:00" }, { time: "19:45" },
      { time: "20:15" }, { time: "21:00" }, { time: "21:30" },
    ],
  },
  {
    destination: "Udupi",
    destinationKey: "udupi",
    times: [
      { time: "13:30" }, { time: "14:00" }, { time: "15:00" }, { time: "16:00" },
      { time: "17:00" },
    ],
  },
  {
    destination: "Kundapura",
    destinationKey: "kundapura",
    times: [{ time: "13:15" }, { time: "13:30" }, { time: "15:30" }],
  },
  { destination: "Gokarna", destinationKey: "gokarna", times: [{ time: "11:30" }] },
  {
    destination: "Mysuru/Bengaluru",
    destinationKey: "mysuru_bengaluru",
    times: [
      { time: "07:15" }, { time: "07:45" }, { time: "08:00" }, { time: "10:30" },
      { time: "11:15" }, { time: "11:30" }, { time: "11:40" }, { time: "17:45" },
      { time: "18:30" }, { time: "19:00" }, { time: "19:45" },
      { time: "10:15", notes: "RH-HSN" }, { time: "20:01", notes: "KNR SLP" },
      { time: "20:33", notes: "KDB" }, { time: "21:16", notes: "MYS" },
      { time: "21:50", notes: "HSN" }, { time: "22:40", notes: "HSN" },
    ],
  },
  {
    destination: "Airavata (Service)",
    destinationKey: "airavata_service",
    times: [
      { time: "09:45" }, { time: "11:05" }, { time: "13:00" }, { time: "16:45" },
      { time: "22:00", notes: "Ooty" },
    ],
  },
  {
    destination: "Mysuru",
    destinationKey: "mysuru",
    times: [
        { time: "05:30" }, { time: "05:45" }, { time: "06:10" }, { time: "06:30" },
        { time: "06:45" }, { time: "07:15" }, { time: "08:00" }, { time: "08:10" },
        { time: "08:20" }, { time: "08:45" }, { time: "09:30" }, { time: "09:40" },
        { time: "10:00" }, { time: "10:30" }, { time: "11:00" }, { time: "12:40" },
        { time: "13:20" }, { time: "13:45" }, { time: "14:30" }, { time: "15:10" },
        { time: "15:20", notes: "RH" }, { time: "16:15" }, { time: "17:00" }, { time: "17:45" },
        { time: "18:30" }, { time: "19:00" }, { time: "19:45" }, { time: "21:00" },
    ],
  },
  {
    destination: "Madikeri",
    destinationKey: "madikeri",
    times: [
      { time: "10:45" }, { time: "12:20" }, { time: "13:00" }, { time: "14:00" },
      { time: "14:15" }, { time: "14:50" }, { time: "15:40" }, { time: "15:00" },
      { time: "15:50" }, { time: "16:30" }, { time: "16:50" },
    ],
  },
  {
    destination: "Puttur-Sullia",
    destinationKey: "puttur_sullia",
    times: [
        { time: "06:15" }, { time: "06:45" }, { time: "07:00" }, { time: "07:30" }, { time: "07:55" }, 
        { time: "08:15" }, { time: "08:30" }, { time: "08:45" }, { time: "09:00" }, { time: "09:15" },
        { time: "09:30" }, { time: "09:40" }, { time: "09:50" }, { time: "10:00" }, { time: "10:10" }, 
        { time: "10:20" }, { time: "10:30" }, { time: "10:40" }, { time: "10:50" }, { time: "11:00" }, 
        { time: "11:10" }, { time: "11:20" }, { time: "11:30" }, { time: "11:40" }, { time: "11:50" }, 
        { time: "12:00" }, { time: "12:10" }, { time: "12:20" }, { time: "12:40" }, { time: "13:00" }, 
        { time: "13:15" }, { time: "13:30" }, { time: "13:45" }, { time: "14:00" }, { time: "14:15" }, 
        { time: "14:30" }, { time: "14:45" }, { time: "15:00" }, { time: "15:15" }, { time: "15:30" }, 
        { time: "15:45" }, { time: "16:00" }, { time: "16:10" }, { time: "16:30" }, { time: "16:45" }, 
        { time: "17:00" }, { time: "17:15" }, { time: "17:30" }, { time: "17:55" }, { time: "18:20" }, 
        { time: "18:40" }, { time: "19:00" }, { time: "19:15" }, { time: "19:45" }, { time: "20:15" }, 
        { time: "20:30" }
    ],
  },
  {
    destination: "Dharmasthala",
    destinationKey: "dharmasthala",
    times: [
        { time: "06:15" }, { time: "07:00" }, { time: "07:25" }, { time: "07:45" }, { time: "08:15" },
        { time: "08:45" }, { time: "09:00" }, { time: "09:30" }, { time: "10:00" }, { time: "10:30" },
        { time: "10:45" }, { time: "11:15" }, { time: "11:40" }, { time: "12:30" }, { time: "13:00" },
        { time: "13:25" }, { time: "13:45" }, { time: "14:20" }, { time: "14:45" }, { time: "15:40" },
        { time: "16:30" }, { time: "17:00" }, { time: "17:30" }, { time: "18:45" }, { time: "19:45" }
    ],
  },
  {
    destination: "Bellare/Subramanya",
    destinationKey: "bellare_subramanya",
    times: [
      { time: "06:15" }, { time: "06:45" }, { time: "09:00" }, { time: "10:30" },
      { time: "11:00" }, { time: "14:00" }, { time: "14:30" }, { time: "17:15" },
      { time: "18:15" },
    ],
  },
  {
    destination: "Bellare",
    destinationKey: "bellare",
    times: [
        { time: "07:00" }, { time: "07:40" }, { time: "08:30" }, { time: "09:30" }, { time: "10:00" },
        { time: "10:30" }, { time: "10:45" }, { time: "11:15" }, { time: "11:30" }, { time: "11:45" },
        { time: "12:00" }, { time: "12:30" }, { time: "13:15" }, { time: "13:30" }, { time: "13:40" },
        { time: "14:00" }, { time: "15:00" }, { time: "15:15" }, { time: "15:30" }, { time: "16:10" },
        { time: "16:30" }, { time: "16:45" }
    ],
  },
  {
    destination: "Bellare/Kalmadka",
    destinationKey: "bellare_kalmadka",
    times: [
      { time: "09:30" }, { time: "12:30" }, { time: "13:15" }, { time: "16:15" },
      { time: "17:45" },
    ],
  },
  { destination: "Bellare/Pailaru", destinationKey: "bellare_pailaru", times: [{ time: "18:45" }] },
  {
    destination: "Bellare/Chokkadi/Sullia",
    destinationKey: "bellare_chokkadi_sullia",
    times: [{ time: "07:00" }, { time: "15:45" }],
  },
  {
    destination: "Kaniyooru/Subramanya",
    destinationKey: "kaniyooru_subramanya",
    times: [
      { time: "07:05" }, { time: "07:20" }, { time: "07:45" }, { time: "08:15" },
      { time: "09:30" }, { time: "10:30" }, { time: "10:45" }, { time: "11:30" },
      { time: "12:00" }, { time: "12:45" }, { time: "13:30" }, { time: "15:15" },
      { time: "16:45" }, { time: "17:30" }, { time: "20:00", notes: "SLPR" },
    ],
  },
  {
    destination: "Kaniyooru/Nintikallu",
    destinationKey: "kaniyooru_nintikallu",
    times: [
        { time: "06:30" }, { time: "06:45" }, { time: "07:10" }, { time: "07:20" }, { time: "07:30" }, 
        { time: "07:45" }, { time: "08:15" }, { time: "08:40" }, { time: "09:15" }, { time: "09:30" },
        { time: "09:45" }, { time: "10:15" }, { time: "10:45" }, { time: "11:15" }, { time: "11:30" },
        { time: "12:00", notes: "BNG" }, { time: "12:30" }, { time: "12:45" }, { time: "13:00" }, 
        { time: "13:30" }, { time: "13:45" }, { time: "14:00" }, { time: "14:30" }, { time: "15:00" }, 
        { time: "15:15" }, { time: "15:30" }, { time: "16:00" }, { time: "16:30" }, { time: "17:30" }, 
        { time: "18:15" }, { time: "18:30" }, { time: "19:00" }, { time: "19:30" }, { time: "20:00" }
    ],
  },
  {
    destination: "Balugodu",
    destinationKey: "balugodu",
    times: [{ time: "06:30" }, { time: "09:45" }, { time: "12:30" }, { time: "16:30" }, { time: "14:30" }],
  },
  {
    destination: "Veeramangala",
    destinationKey: "veeramangala",
    times: [{ time: "07:30" }, { time: "09:15" }, { time: "13:15" }, { time: "15:30" }],
  },
  {
    destination: "Edamangala/Kadaba",
    destinationKey: "edamangala_kadaba",
    times: [{ time: "14:00" }, { time: "18:30" }],
  },
  { destination: "Shanthigodu", destinationKey: "shanthigodu", times: [{ time: "08:15" }, { time: "17:00" }] },
  { destination: "Anadka", destinationKey: "anadka", times: [{ time: "07:30" }, { time: "17:15" }] },
  {
    destination: "Shanthimogaru/Kadaba",
    destinationKey: "shanthimogaru_kadaba",
    times: [
      { time: "09:00" }, { time: "09:35" }, { time: "10:30" }, { time: "11:45" },
      { time: "12:15" }, { time: "12:35" }, { time: "13:15" }, { time: "14:45" },
      { time: "16:15" }, { time: "17:15" }, { time: "10:00" },
    ],
  },
  {
    destination: "Kadaba/Subramanya",
    destinationKey: "kadaba_subramanya",
    times: [
      { time: "06:45" }, { time: "07:45" }, { time: "09:20" }, { time: "11:00" },
      { time: "12:45" }, { time: "15:45" }, { time: "17:00" },
    ],
  },
  {
    destination: "Sulliapadavu",
    destinationKey: "sulliapadavu",
    times: [
      { time: "07:00" }, { time: "07:15" }, { time: "07:30", notes: "ESR" },
      { time: "08:15" }, { time: "08:40", notes: "RNJ" }, { time: "10:15" },
      { time: "11:15" }, { time: "11:45", notes: "ESR" }, { time: "13:15" },
      { time: "14:30" }, { time: "15:30", notes: "RSR" }, { time: "15:45" },
      { time: "17:00" }, { time: "18:15" }, { time: "19:30" },
    ],
  },
  {
    destination: "Renja/Sulliapadavu",
    destinationKey: "renja_sulliapadavu",
    times: [{ time: "08:40" }, { time: "16:10" }],
  },
  {
    destination: "Eshwaramangala/Sulliapadavu",
    destinationKey: "eshwaramangala_sulliapadavu",
    times: [{ time: "07:30" }, { time: "11:45" }, { time: "15:30" }, { time: "19:30" }],
  },
  {
    destination: "Kotyadi",
    destinationKey: "kotyadi",
    times: [
      { time: "06:35" }, { time: "07:00" }, { time: "08:40" }, { time: "09:45" },
      { time: "10:45" }, { time: "11:15" }, { time: "13:30" }, { time: "14:00" },
      { time: "14:30" }, { time: "17:00" },
    ],
  },
  {
    destination: "Kuntaru",
    destinationKey: "kuntaru",
    times: [{ time: "07:45" }, { time: "12:30" }, { time: "15:45" }, { time: "16:30" }, { time: "17:45" }],
  },
  {
    destination: "Kasaragod",
    destinationKey: "kasaragod",
    times: [
      { time: "06:40" }, { time: "07:15" }, { time: "08:00" }, { time: "08:15" },
      { time: "09:10" }, { time: "10:45" }, { time: "11:10" }, { time: "12:10" },
      { time: "13:00" }, { time: "17:00" }, { time: "18:15" },
    ],
  },
  { destination: "Malla/Maduru", destinationKey: "malla_maduru", times: [{ time: "11:20" }, { time: "17:00" }] },
  { destination: "Padyana", destinationKey: "padyana", times: [{ time: "07:20" }, { time: "08:30" }] },
  {
    destination: "Savanuru/Bellare",
    destinationKey: "savanuru_bellare",
    times: [
      { time: "06:45" }, { time: "07:45" }, { time: "09:15" }, { time: "11:00" },
      { time: "12:45" }, { time: "15:45" }, { time: "17:00" },
    ],
  },
  {
    destination: "Perlampady/Bellare",
    destinationKey: "perlampady_bellare",
    times: [
      { time: "07:15" }, { time: "08:15" }, { time: "12:00", notes: "PMR" },
      { time: "14:00" }, { time: "15:15" }, { time: "16:00" }, { time: "17:00" },
      { time: "18:00", notes: "PMR" }, { time: "19:15" },
    ],
  },
  {
    destination: "Munduru/Tingalady",
    destinationKey: "munduru_tingalady",
    times: [
      { time: "07:20" }, { time: "13:30" }, { time: "15:20" }, { time: "16:20" },
      { time: "16:45" }, { time: "18:15" },
    ],
  },
  {
    destination: "Kukkujadka",
    destinationKey: "kukkujadka",
    times: [{ time: "07:00" }, { time: "13:00" }, { time: "15:45" }, { time: "17:00" }, { time: "17:45" }],
  },
  {
    destination: "Edamangala",
    destinationKey: "edamangala",
    times: [{ time: "07:40" }, { time: "14:00" }, { time: "18:15" }, { time: "18:30" }],
  },
  {
    destination: "Vittla/Alike",
    destinationKey: "vittla_alike",
    times: [{ time: "06:50" }, { time: "07:20" }, { time: "09:05" }, { time: "15:05" }],
  },
  {
    destination: "Uppala/Mittanadka",
    destinationKey: "uppala_mittanadka",
    times: [
      { time: "07:30" }, { time: "09:45" }, { time: "12:30" }, { time: "13:00" },
      { time: "17:15" },
    ],
  },
  {
    destination: "Pakalakunja",
    destinationKey: "pakalakunja",
    times: [{ time: "13:45" }, { time: "14:45" }, { time: "16:30" }, { time: "17:10" }],
  },
  {
    destination: "Tambutadka",
    destinationKey: "tambutadka",
    times: [{ time: "07:25" }, { time: "13:00" }, { time: "16:30" }],
  },
  { destination: "Darbetadka", destinationKey: "darbetadka", times: [{ time: "08:00" }, { time: "16:15" }] },
  {
    destination: "Uppalige/Darbetadka",
    destinationKey: "uppalige_darbetadka",
    times: [{ time: "07:30" }, { time: "16:30" }],
  },
  { destination: "Derla", destinationKey: "derla", times: [{ time: "07:30" }, { time: "16:30" }] },
  { destination: "Kuriya", destinationKey: "kuriya", times: [{ time: "07:45" }, { time: "16:45" }] },
  { destination: "Kedila", destinationKey: "kedila", times: [{ time: "08:10" }, { time: "17:00" }] },
  { destination: "Surya", destinationKey: "surya", times: [{ time: "08:00" }, { time: "16:45" }] },
  { destination: "Kadeshivalaya", destinationKey: "kadeshivalaya", times: [{ time: "17:30" }] },
  { destination: "Bellipady", destinationKey: "bellipady", times: [{ time: "07:45" }, { time: "16:45" }] },
  { destination: "Kodimara", destinationKey: "kodimara", times: [{ time: "07:30" }, { time: "17:00" }] },
  {
    destination: "Manjeshwar",
    destinationKey: "manjeshwar",
    times: [{ time: "07:00" }, { time: "11:30" }, { time: "16:45" }],
  },
  {
    destination: "Panaje",
    destinationKey: "panaje",
    times: [{ time: "07:00" }, { time: "18:45" }, { time: "19:45" }],
  },
  {
    destination: "Bandaru",
    destinationKey: "bandaru",
    times: [{ time: "08:30" }],
  },
  {
    destination: "Ujire",
    destinationKey: "ujire",
    times: [{ time: "15:15" }],
  },
  {
    destination: "Dolpady",
    destinationKey: "dolpady",
    times: [{ time: "05:10" }, { time: "08:45" }],
  },
  {
    destination: "Delampady",
    destinationKey: "delampady",
    times: [{ time: "10:15" }, { time: "18:15" }],
  },
];
