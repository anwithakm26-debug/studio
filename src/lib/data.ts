export type BusTime = {
  time: string;
  notes?: string;
};

export type BusRoute = {
  destination: string;
  times: BusTime[];
};

export const busSchedule: BusRoute[] = [
  {
    destination: "Panaji",
    times: [{ time: "06:45" }, { time: "06:45" }],
  },
  {
    destination: "Hubballi",
    times: [{ time: "07:30" }, { time: "07:30" }],
  },
  {
    destination: "Mangaluru",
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
    times: [
      { time: "13:30" }, { time: "14:00" }, { time: "15:00" }, { time: "16:00" },
      { time: "17:00" },
    ],
  },
  {
    destination: "Kundapura",
    times: [{ time: "13:15" }, { time: "13:30" }, { time: "15:30" }],
  },
  { destination: "Gokarna", times: [{ time: "11:30" }] },
  {
    destination: "Mysuru/Bengaluru",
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
    times: [
      { time: "09:45" }, { time: "11:05" }, { time: "13:00" }, { time: "16:45" },
      { time: "22:00", notes: "Ooty" },
    ],
  },
  {
    destination: "Mysuru",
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
    times: [
      { time: "10:45" }, { time: "12:20" }, { time: "13:00" }, { time: "14:00" },
      { time: "14:15" }, { time: "14:50" }, { time: "15:40" }, { time: "15:00" },
      { time: "15:50" }, { time: "16:30" }, { time: "16:50" },
    ],
  },
  {
    destination: "Puttur-Sullia",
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
    times: [
      { time: "06:15" }, { time: "06:45" }, { time: "09:00" }, { time: "10:30" },
      { time: "11:00" }, { time: "14:00" }, { time: "14:30" }, { time: "17:15" },
      { time: "18:15" },
    ],
  },
  {
    destination: "Bellare",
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
    times: [
      { time: "09:30" }, { time: "12:30" }, { time: "13:15" }, { time: "16:15" },
      { time: "17:45" },
    ],
  },
  { destination: "Bellare/Pailaru", times: [{ time: "18:45" }] },
  {
    destination: "Bellare/Chokkadi/Sullia",
    times: [{ time: "07:00" }, { time: "15:45" }],
  },
  {
    destination: "Kaniyooru/Subramanya",
    times: [
      { time: "07:05" }, { time: "07:20" }, { time: "07:45" }, { time: "08:15" },
      { time: "09:30" }, { time: "10:30" }, { time: "10:45" }, { time: "11:30" },
      { time: "12:00" }, { time: "12:45" }, { time: "13:30" }, { time: "15:15" },
      { time: "16:45" }, { time: "17:30" }, { time: "20:00", notes: "SLPR" },
    ],
  },
  {
    destination: "Kaniyooru/Nintikallu",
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
    times: [{ time: "06:30" }, { time: "09:45" }, { time: "12:30" }, { time: "16:30" }, { time: "14:30" }],
  },
  {
    destination: "Veeramangala",
    times: [{ time: "07:30" }, { time: "09:15" }, { time: "13:15" }, { time: "15:30" }],
  },
  {
    destination: "Edamangala/Kadaba",
    times: [{ time: "14:00" }, { time: "18:30" }],
  },
  { destination: "Shanthigodu", times: [{ time: "08:15" }, { time: "17:00" }] },
  { destination: "Anadka", times: [{ time: "07:30" }, { time: "17:15" }] },
  {
    destination: "Shanthimogaru/Kadaba",
    times: [
      { time: "09:00" }, { time: "09:35" }, { time: "10:30" }, { time: "11:45" },
      { time: "12:15" }, { time: "12:35" }, { time: "13:15" }, { time: "14:45" },
      { time: "16:15" }, { time: "17:15" }, { time: "10:00" },
    ],
  },
  {
    destination: "Kadaba/Subramanya",
    times: [
      { time: "06:45" }, { time: "07:45" }, { time: "09:20" }, { time: "11:00" },
      { time: "12:45" }, { time: "15:45" }, { time: "17:00" },
    ],
  },
  {
    destination: "Sulliapadavu",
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
    times: [{ time: "08:40" }, { time: "16:10" }],
  },
  {
    destination: "Eshwaramangala/Sulliapadavu",
    times: [{ time: "07:30" }, { time: "11:45" }, { time: "15:30" }, { time: "19:30" }],
  },
  {
    destination: "Kotyadi",
    times: [
      { time: "06:35" }, { time: "07:00" }, { time: "08:40" }, { time: "09:45" },
      { time: "10:45" }, { time: "11:15" }, { time: "13:30" }, { time: "14:00" },
      { time: "14:30" }, { time: "17:00" },
    ],
  },
  {
    destination: "Kuntaru",
    times: [{ time: "07:45" }, { time: "12:30" }, { time: "15:45" }, { time: "16:30" }, { time: "17:45" }],
  },
  {
    destination: "Kasaragod",
    times: [
      { time: "06:40" }, { time: "07:15" }, { time: "08:00" }, { time: "08:15" },
      { time: "09:10" }, { time: "10:45" }, { time: "11:10" }, { time: "12:10" },
      { time: "13:00" }, { time: "17:00" }, { time: "18:15" },
    ],
  },
  { destination: "Malla/Maduru", times: [{ time: "11:20" }, { time: "17:00" }] },
  { destination: "Padyana", times: [{ time: "07:20" }, { time: "08:30" }] },
  {
    destination: "Savanuru/Bellare",
    times: [
      { time: "06:45" }, { time: "07:45" }, { time: "09:15" }, { time: "11:00" },
      { time: "12:45" }, { time: "15:45" }, { time: "17:00" },
    ],
  },
  {
    destination: "Perlampady/Bellare",
    times: [
      { time: "07:15" }, { time: "08:15" }, { time: "12:00", notes: "PMR" },
      { time: "14:00" }, { time: "15:15" }, { time: "16:00" }, { time: "17:00" },
      { time: "18:00", notes: "PMR" }, { time: "19:15" },
    ],
  },
  {
    destination: "Munduru/Tingalady",
    times: [
      { time: "07:20" }, { time: "13:30" }, { time: "15:20" }, { time: "16:20" },
      { time: "16:45" }, { time: "18:15" },
    ],
  },
  {
    destination: "Kukkujadka",
    times: [{ time: "07:00" }, { time: "13:00" }, { time: "15:45" }, { time: "17:00" }, { time: "17:45" }],
  },
  {
    destination: "Edamangala",
    times: [{ time: "07:40" }, { time: "14:00" }, { time: "18:15" }, { time: "18:30" }],
  },
  {
    destination: "Vittla/Alike",
    times: [{ time: "06:50" }, { time: "07:20" }, { time: "09:05" }, { time: "15:05" }],
  },
  {
    destination: "Uppala/Mittanadka",
    times: [
      { time: "07:30" }, { time: "09:45" }, { time: "12:30" }, { time: "13:00" },
      { time: "17:15" },
    ],
  },
  {
    destination: "Pakalakunja",
    times: [{ time: "13:45" }, { time: "14:45" }, { time: "16:30" }, { time: "17:10" }],
  },
  {
    destination: "Tambutadka",
    times: [{ time: "07:25" }, { time: "13:00" }, { time: "16:30" }],
  },
  { destination: "Darbetadka", times: [{ time: "08:00" }, { time: "16:15" }] },
  {
    destination: "Uppalige/Darbetadka",
    times: [{ time: "07:30" }, { time: "16:30" }],
  },
  { destination: "Derla", times: [{ time: "07:30" }, { time: "16:30" }] },
  { destination: "Kuriya", times: [{ time: "07:45" }, { time: "16:45" }] },
  { destination: "Kedila", times: [{ time: "08:10" }, { time: "17:00" }] },
  { destination: "Surya", times: [{ time: "08:00" }, { time: "16:45" }] },
  { destination: "Kadeshivalaya", times: [{ time: "17:30" }] },
  { destination: "Bellipady", times: [{ time: "07:45" }, { time: "16:45" }] },
  { destination: "Kodimara", times: [{ time: "07:30" }, { time: "17:00" }] },
  {
    destination: "Manjeshwar",
    times: [{ time: "07:00" }, { time: "11:30" }, { time: "16:45" }],
  },
  {
    destination: "Panaje",
    times: [{ time: "07:00" }, { time: "18:45" }, { time: "19:45" }],
  },
  {
    destination: "Bandaru",
    times: [{ time: "08:30" }],
  },
  {
    destination: "Ujire",
    times: [{ time: "15:15" }],
  },
  {
    destination: "Dolpady",
    times: [{ time: "05:10" }, { time: "08:45" }],
  },
  {
    destination: "Delampady",
    times: [{ time: "10:15" }, { time: "18:15" }],
  },
];
