import { Calendar2027Event, Calendar2027Settings } from '../types';

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
] as const;

export const MONTH_SHORT_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec'
] as const;

export const initialCalendar2027Settings: Calendar2027Settings = {
  year: 2027,
  theme: 'Resting on His unlimited Power',
  scripture: 'EPHESIANS 3:20',
  npoReg: 'NPO Reg: 145-380',
  districtName: 'eMalahleni Central District',
  churchName: 'Hendrina Alliance Church'
};

export const initialCalendar2027Events: Calendar2027Event[] = [
  // ================= JANUARY (0) =================
  { id: 'c27-jan-l1', month: 0, days: [11, 12, 13, 14, 15], dateLabel: '11 - 15', title: 'Fasting and Prayer Revival', scope: 'local' },
  { id: 'c27-jan-l2', month: 0, days: [26], dateLabel: '26', title: 'Deaconate & In-house Pastors Empowerment', scope: 'local' },
  { id: 'c27-jan-l3', month: 0, days: [29], dateLabel: '29', title: 'Half Night Prayer Service', scope: 'local' },

  // ================= FEBRUARY (1) =================
  { id: 'c27-feb-d1', month: 1, days: [27], dateLabel: '27', title: 'PASSOVER PRELUDE', scope: 'district', notes: 'Provisional ECD 2027 date — date TBC' },
  { id: 'c27-feb-l1', month: 1, days: [6], dateLabel: '6', title: 'Local Ministers Workshop', scope: 'local' },
  { id: 'c27-feb-l2', month: 1, days: [7], dateLabel: '7', title: 'Kids Church Re-opens', scope: 'local' },
  { id: 'c27-feb-l3', month: 1, days: [10], dateLabel: '10', title: "Pastor Mathapelo's Birthday", scope: 'local' },
  { id: 'c27-feb-l4', month: 1, days: [13], dateLabel: '13', title: 'Mega Youth Fellowship Re-opens', scope: 'local' },
  { id: 'c27-feb-l5', month: 1, days: [20], dateLabel: '20', title: 'Mega Ladies Fellowship Re-opens', scope: 'local' },
  { id: 'c27-feb-l6', month: 1, days: [21], dateLabel: '21', title: "Mega Men's Fellowship Re-opens", scope: 'local' },
  { id: 'c27-feb-l7', month: 1, days: [22], dateLabel: '22', title: 'Deaconate & In-house Pastors Empowerment', scope: 'local' },

  // ================= MARCH (2) =================
  { id: 'c27-mar-n1', month: 2, days: [26, 27, 28], dateLabel: '26 - 28', title: 'NATIONAL PASSOVER', scope: 'national' },
  { id: 'c27-mar-l1', month: 2, days: [13], dateLabel: '13', title: 'Pensioners Breakfast Prayer', scope: 'local' },
  { id: 'c27-mar-l2', month: 2, days: [20], dateLabel: '20', title: 'Mega Ladies Fellowship', scope: 'local' },
  { id: 'c27-mar-l3', month: 2, days: [21], dateLabel: '21', title: "Mega Men's Fellowship", scope: 'local' },
  { id: 'c27-mar-l4', month: 2, days: [21], dateLabel: '21', title: 'Mega Youth Fellowship', scope: 'local' },
  { id: 'c27-mar-l5', month: 2, days: [23], dateLabel: '23', title: 'Deaconate & In-house Pastors Empowerment', scope: 'local' },
  { id: 'c27-mar-l6', month: 2, days: [24], dateLabel: '24', title: 'Holy Communion Service', scope: 'local' },

  // ================= APRIL (3) =================
  { id: 'c27-apr-d1', month: 3, days: [24], dateLabel: '24', title: 'DISTRICT LADIES CONVENTION', scope: 'district', notes: 'Provisional ECD 2027 date — date TBC' },
  { id: 'c27-apr-l1', month: 3, days: [10], dateLabel: '10', title: 'Mega Ladies Outreach', scope: 'local' },
  { id: 'c27-apr-l2', month: 3, days: [17], dateLabel: '17', title: "Mega Business Expo '27", scope: 'local' },
  { id: 'c27-apr-l3', month: 3, days: [25], dateLabel: '25', title: 'Welcoming New Members & Child Dedication', scope: 'local' },
  { id: 'c27-apr-l4', month: 3, days: [27], dateLabel: '27', title: 'Deaconate & In-house Pastors Empowerment', scope: 'local' },
  { id: 'c27-apr-l5', month: 3, days: [28], dateLabel: '28', title: 'Holy Communion Service', scope: 'local' },

  // ================= MAY (4) =================
  { id: 'c27-may-d1', month: 4, days: [1], dateLabel: '1', title: "DISTRICT MEN'S CONVENTION", scope: 'district', notes: 'Provisional ECD 2027 date — date TBC' },
  { id: 'c27-may-l1', month: 4, days: [2], dateLabel: '2', title: 'Mega Family Fun Day', scope: 'local', notes: 'Confirm 1 May vs 2 May in Admin if needed' },
  { id: 'c27-may-l2', month: 4, days: [9], dateLabel: '9', title: "Mother's Day Special Service", scope: 'local' },
  { id: 'c27-may-l3', month: 4, days: [28], dateLabel: '28', title: 'Mega Ladies Prayer Service', scope: 'local' },
  { id: 'c27-may-l4', month: 4, days: [29], dateLabel: '29', title: 'Mega Youth Service with Prophet', scope: 'local' },

  // ================= JUNE (5) =================
  { id: 'c27-jun-n1', month: 5, days: [16], dateLabel: '16', title: 'YOUTH PULL TOGETHER', scope: 'national' },
  { id: 'c27-jun-l1', month: 5, days: [6], dateLabel: '6', title: 'Deaconate & In-house Pastors Empowerment', scope: 'local' },
  { id: 'c27-jun-l2', month: 5, days: [12], dateLabel: '12', title: 'Local Ministers Workshop', scope: 'local' },
  { id: 'c27-jun-l3', month: 5, days: [20], dateLabel: '20', title: "Prophet's 50th Birthday", scope: 'local' },

  // ================= JULY (6) =================
  { id: 'c27-jul-l1', month: 6, days: [16, 17, 18], dateLabel: '16 - 18', title: "Mega Men's Prayer Camp", scope: 'local' },

  // ================= AUGUST (7) =================
  { id: 'c27-aug-n1', month: 7, days: [6, 7], dateLabel: '6 - 7', title: "NATIONAL MEN'S CONVENTION", scope: 'national' },
  { id: 'c27-aug-d1', month: 7, days: [27, 28, 29], dateLabel: '27 - 29', title: 'SUNDAY SCHOOL CAMP', scope: 'district', notes: 'Provisional ECD 2027 date — date TBC' },
  { id: 'c27-aug-l1', month: 7, days: [9], dateLabel: '9', title: 'Mega Ladies Special Day', scope: 'local' },

  // ================= SEPTEMBER (8) =================
  { id: 'c27-sep-n1', month: 8, days: [27, 28, 29, 30], overflowNextDays: [1], dateLabel: '27 - 1', title: 'NATIONAL LADIES CONVENTION', scope: 'national' },
  { id: 'c27-sep-l1', month: 8, days: [10, 11, 12], dateLabel: '10 - 12', title: 'Itende Lama 2K', scope: 'local' },

  // ================= OCTOBER (9) =================
  { id: 'c27-oct-n1', month: 9, days: [1], dateLabel: '27 - 1', title: 'NATIONAL LADIES CONVENTION', scope: 'national' },

  // ================= NOVEMBER (10) =================
  { id: 'c27-nov-n1', month: 10, days: [4, 5, 6, 7], dateLabel: '4 - 7', title: "NATIONAL SENIOR CITIZENS' TOUR", scope: 'national' },
  { id: 'c27-nov-l1', month: 10, days: [17, 18, 19, 20], dateLabel: '17 - 20', title: 'Power House 27', scope: 'local' },
  { id: 'c27-nov-l2', month: 10, days: [21], dateLabel: '21', title: "Thanksgiving / Prophet's Appreciation Day", scope: 'local' },

  // ================= DECEMBER (11) =================
  { id: 'c27-dec-n1', month: 11, days: [10, 11, 12], dateLabel: '10 - 12', title: 'SUMMER YOUTH CAMP', scope: 'national' }
];
