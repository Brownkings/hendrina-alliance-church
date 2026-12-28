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
  { id: 'c27-jan-1', month: 0, days: [6], dateLabel: '6', title: "MINISTERS' COUNCIL", scope: 'district' },
  { id: 'c27-jan-2', month: 0, days: [9], dateLabel: '9', title: 'DCC & DISTRICT CONFERENCE', scope: 'district' },
  { id: 'c27-jan-3', month: 0, days: [10], dateLabel: '10', title: 'NATIONAL PRAYER & FASTING DAY', scope: 'national' },
  { id: 'c27-jan-4', month: 0, days: [16], dateLabel: '16', title: 'ROADSHOW', scope: 'national' },
  { id: 'c27-jan-5', month: 0, days: [30], dateLabel: '30', title: 'LEADERSHIP WORKSHOP', scope: 'district' },
  { id: 'c27-jan-l1', month: 0, days: [3], dateLabel: '3', title: 'Holy Communion Sunday', scope: 'local' },
  { id: 'c27-jan-l2', month: 0, days: [17], dateLabel: '17', title: '2027 Vision & Prayer Launch', scope: 'local' },

  // ================= FEBRUARY (1) =================
  { id: 'c27-feb-1', month: 1, days: [12, 13, 14], dateLabel: '12 - 14', title: 'SUNDAY SCHOOL SEMINAR', scope: 'national' },
  { id: 'c27-feb-2', month: 1, days: [27], dateLabel: '27', title: 'PASSOVER PRELUDE', scope: 'district' },
  { id: 'c27-feb-3', month: 1, days: [28], dateLabel: '28', title: 'OFFICE, PRAYER & OFFERING DAY', scope: 'national' },
  { id: 'c27-feb-l1', month: 1, days: [7], dateLabel: '7', title: 'Holy Communion Sunday', scope: 'local' },
  { id: 'c27-feb-l2', month: 1, days: [20], dateLabel: '20', title: 'Couples & Family Fellowship', scope: 'local' },

  // ================= MARCH (2) =================
  { id: 'c27-mar-1', month: 2, days: [4], dateLabel: '4', title: "OVERSEERS' MEETING", scope: 'national' },
  { id: 'c27-mar-2', month: 2, days: [13], dateLabel: '13', title: 'PBC GRADUATION', scope: 'national' },
  { id: 'c27-mar-3', month: 2, days: [26, 27, 28], dateLabel: '26 - 28', title: 'NATIONAL PASSOVER', scope: 'national' },
  { id: 'c27-mar-l1', month: 2, days: [7], dateLabel: '7', title: 'Holy Communion Sunday', scope: 'local' },
  { id: 'c27-mar-l2', month: 2, days: [28], dateLabel: '28', title: 'Easter Sunrise & Celebration', scope: 'local' },

  // ================= APRIL (3) =================
  { id: 'c27-apr-1', month: 3, days: [3], dateLabel: '3', title: 'S. SCHOOL & YOUTH PLANNING', scope: 'district' },
  { id: 'c27-apr-2', month: 3, days: [7], dateLabel: '7', title: "MINISTERS' COUNCIL", scope: 'district' },
  { id: 'c27-apr-3', month: 3, days: [11], dateLabel: '11', title: 'PBC PRAYER & OFFERING DAY', scope: 'national' },
  { id: 'c27-apr-4', month: 3, days: [24], dateLabel: '24', title: 'DISTRICT LADIES CONVENTION', scope: 'district' },
  { id: 'c27-apr-l1', month: 3, days: [4], dateLabel: '4', title: 'Holy Communion Sunday', scope: 'local' },
  { id: 'c27-apr-l2', month: 3, days: [17], dateLabel: '17', title: 'KwaZamokuhle Community Outreach', scope: 'local' },

  // ================= MAY (4) =================
  { id: 'c27-may-1', month: 4, days: [1], dateLabel: '1', title: "MEN'S CONVENTION", scope: 'district' },
  { id: 'c27-may-2', month: 4, days: [14, 15, 16], dateLabel: '14 - 16', title: "MINISTERS' WIVES CONVENTION", scope: 'national' },
  { id: 'c27-may-l1', month: 4, days: [2], dateLabel: '2', title: 'Holy Communion Sunday', scope: 'local' },
  { id: 'c27-may-l2', month: 4, days: [9], dateLabel: '9', title: "Mother's Day Thanksgiving", scope: 'local' },

  // ================= JUNE (5) =================
  { id: 'c27-jun-1', month: 5, days: [5], dateLabel: '5', title: 'DISTRICT PRAYER REVIVAL', scope: 'district' },
  { id: 'c27-jun-2', month: 5, days: [6, 13, 20], dateLabel: '6, 13, 20', title: 'PULPIT EXCHANGE', scope: 'district' },
  { id: 'c27-jun-3', month: 5, days: [10], dateLabel: '10', title: "OVERSEERS' MEETING", scope: 'national' },
  { id: 'c27-jun-4', month: 5, days: [16], dateLabel: '16', title: 'YOUTH PULL TOGETHER', scope: 'national' },
  { id: 'c27-jun-5', month: 5, days: [19], dateLabel: '19', title: 'GROUP A & B WORKSHOP', scope: 'district' },
  { id: 'c27-jun-6', month: 5, days: [26], dateLabel: '26', title: 'BUSINESS SYMPOSIUM', scope: 'national' },
  { id: 'c27-jun-7', month: 5, days: [28, 29, 30], overflowNextDays: [1, 2], dateLabel: '28 - 2', title: "MINISTERS' CONVENTION", scope: 'national' },
  { id: 'c27-jun-l1', month: 5, days: [6], dateLabel: '6', title: 'Holy Communion Sunday', scope: 'local' },
  { id: 'c27-jun-l2', month: 5, days: [19], dateLabel: '19', title: 'Winter Warmth Outreach Drive', scope: 'local' },

  // ================= JULY (6) =================
  { id: 'c27-jul-1', month: 6, days: [1, 2], dateLabel: '28 - 2', title: "MINISTERS' CONVENTION", scope: 'national' },
  { id: 'c27-jul-2', month: 6, days: [3], dateLabel: '3', title: 'YOUTH SPORTS DAY', scope: 'district' },
  { id: 'c27-jul-3', month: 6, days: [16, 17, 18], dateLabel: '16 - 18', title: "FEMALE MINISTERS' OUTING", scope: 'national' },
  { id: 'c27-jul-4', month: 6, days: [24], dateLabel: '24', title: "LADIES' CONVENTION", scope: 'district' },
  { id: 'c27-jul-5', month: 6, days: [31], dateLabel: '31', title: 'SPECIAL CONFERENCE', scope: 'national' },
  { id: 'c27-jul-l1', month: 6, days: [4], dateLabel: '4', title: 'Holy Communion Sunday', scope: 'local' },
  { id: 'c27-jul-l2', month: 6, days: [25], dateLabel: '25', title: 'Mid-Year Revival & Baptism', scope: 'local' },

  // ================= AUGUST (7) =================
  { id: 'c27-aug-1', month: 7, days: [6, 7], dateLabel: '6 - 7', title: "NATIONAL MENS' CONVENTION", scope: 'national' },
  { id: 'c27-aug-2', month: 7, days: [7], dateLabel: '7', title: 'KWAMHLANGA LADIES CONVENTION', scope: 'district' },
  { id: 'c27-aug-3', month: 7, days: [13], dateLabel: '13', title: "MINISTERS' COUNCIL", scope: 'district' },
  { id: 'c27-aug-4', month: 7, days: [27, 28, 29], dateLabel: '27 - 29', title: 'SUNDAY SCHOOL CAMP', scope: 'district' },
  { id: 'c27-aug-l1', month: 7, days: [1], dateLabel: '1', title: 'Holy Communion Sunday', scope: 'local' },
  { id: 'c27-aug-l2', month: 7, days: [15], dateLabel: '15', title: "Women's & Youth Local Imbizo", scope: 'local' },

  // ================= SEPTEMBER (8) =================
  { id: 'c27-sep-1', month: 8, days: [2], dateLabel: '2', title: "OVERSEERS' MEETING", scope: 'national' },
  { id: 'c27-sep-2', month: 8, days: [15, 16], dateLabel: '15 - 16', title: 'INDUCTION', scope: 'national' },
  { id: 'c27-sep-3', month: 8, days: [27, 28, 29, 30], overflowNextDays: [1], dateLabel: '27 - 1', title: 'LADIES CONVENTION', scope: 'national' },
  { id: 'c27-sep-l1', month: 8, days: [5], dateLabel: '5', title: 'Holy Communion Sunday', scope: 'local' },
  { id: 'c27-sep-l2', month: 8, days: [26], dateLabel: '26', title: 'Heritage Family Sunday', scope: 'local' },

  // ================= OCTOBER (9) =================
  { id: 'c27-oct-1', month: 9, days: [1], dateLabel: '27 - 1', title: 'LADIES CONVENTION', scope: 'national' },
  { id: 'c27-oct-2', month: 9, days: [10], dateLabel: '10', title: 'PBC PRAYER & OFFERING DAY', scope: 'national' },
  { id: 'c27-oct-3', month: 9, days: [24, 25, 26, 27], dateLabel: '24 - 27', title: 'MINISTERS PRAYER RETREAT', scope: 'district' },
  { id: 'c27-oct-4', month: 9, days: [28], dateLabel: '28', title: "OVERSEERS' MEETING", scope: 'national' },
  { id: 'c27-oct-l1', month: 9, days: [3], dateLabel: '3', title: 'Holy Communion Sunday', scope: 'local' },
  { id: 'c27-oct-l2', month: 9, days: [17], dateLabel: '17', title: 'Harvest & Missions Thanksgiving', scope: 'local' },

  // ================= NOVEMBER (10) =================
  { id: 'c27-nov-1', month: 10, days: [4, 5, 6, 7], dateLabel: '4 - 7', title: "SENIOR CITIZENS' TOUR", scope: 'national' },
  { id: 'c27-nov-2', month: 10, days: [10], dateLabel: '10', title: "MINISTERS' COUNCIL", scope: 'district' },
  { id: 'c27-nov-3', month: 10, days: [20], dateLabel: '20', title: 'DCC & DISTRICT CONFERENCE', scope: 'district' },
  { id: 'c27-nov-l1', month: 10, days: [7], dateLabel: '7', title: 'Holy Communion Sunday', scope: 'local' },
  { id: 'c27-nov-l2', month: 10, days: [21], dateLabel: '21', title: 'Church Appreciation & Awards', scope: 'local' },

  // ================= DECEMBER (11) =================
  { id: 'c27-dec-1', month: 11, days: [2, 3, 4], dateLabel: '2 - 4', title: 'NATIONAL CONFERENCE', scope: 'national' },
  { id: 'c27-dec-2', month: 11, days: [10, 11, 12], dateLabel: '10 - 12', title: 'SUMMER YOUTH CAMP', scope: 'national' },
  { id: 'c27-dec-l1', month: 11, days: [5], dateLabel: '5', title: 'Holy Communion Sunday', scope: 'local' },
  { id: 'c27-dec-l2', month: 11, days: [24], dateLabel: '24', title: 'Christmas Eve Candlelight Service', scope: 'local' },
  { id: 'c27-dec-l3', month: 11, days: [31], dateLabel: '31', title: 'Watchnight Crossover Service', scope: 'local' }
];
