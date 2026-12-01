// Spark of Life · The Living Forward Course holiday price dashboard
// Update these numbers, then push. Everything on the page reads from here.
window.SALE = {
  updated: "Tuesday, December 1 at 4:55 p.m. Eastern",
  eyebrow: "The $99 Holiday Price",

  // Sale details (no code needed: the $99 price is applied at checkout)
  code: "",
  regularPrice: 199,
  salePrice: 99,
  saleEnds: "2026-12-04T23:59:00-05:00",      // Friday, December 4 at 11:59 p.m. Eastern
  saleEndsText: "Friday, December 4 at 11:59 p.m. Eastern",

  // All-time course enrollments before the holiday price began (GHL Payments > Transactions,
  // Living Forward course payments, succeeded). Holiday enrollments are added on top.
  // Test orders (e.g. the $0 test on Fri Nov 27, 11:43 a.m.) are never counted.
  enrolledBeforeSale: 41,

  // Courses sold during the holiday price, one entry per day (Eastern time).
  // amount = what was actually paid that day (GHL Transactions). today: true marks today.
  salesByDay: [
    { day: "Thu", date: "Nov 26", count: 0, amount: 0, note: "Holiday price began at 5 p.m." },
    { day: "Fri", date: "Nov 27", count: 0, amount: 0 },
    { day: "Sat", date: "Nov 28", count: 1, amount: 99 },
    { day: "Sun", date: "Nov 29", count: 0, amount: 0 },
    { day: "Mon", date: "Nov 30", count: 3, amount: 297 },
    { day: "Tue", date: "Dec 1", count: 0, amount: 0, today: true },
    { day: "Wed", date: "Dec 2", upcoming: true },
    { day: "Thu", date: "Dec 3", upcoming: true },
    { day: "Fri", date: "Dec 4", upcoming: true }
  ],

  // Holiday emails (GHL Marketing > Emails > each campaign's Statistics)
  emails: [
    { name: "Hope for the holidays: grief course $99", date: "Thu, Nov 26", delivered: 5751, openRate: 15.84, clickRate: 0.24 },
    { name: "It’s Black Friday: The Living Forward Course is Only $99", date: "Fri, Nov 27", delivered: 4486, openRate: 14.51, clickRate: 0.22 },
    { name: "Hope, one lesson at a time", date: "Fri, Nov 27", delivered: 5738, openRate: 16.12, clickRate: 0.26 },
    { name: "12 video lessons for grief, $99 this weekend", date: "Sat, Nov 28", delivered: 5732, openRate: 16.54, clickRate: 0.26 },
    { name: "Still time: 12 video lessons for grief, $99", date: "Sun, Nov 29", delivered: 5598, openRate: 16.74, clickRate: 0.30 },
    { name: "Last day: 12 video lessons for grief, $99", date: "Mon, Nov 30", delivered: 2587, openRate: 11.48, clickRate: 0.12 }
  ],
  emailsStillToCome: "Wednesday morning’s email, and a last-day email on Friday",

  // Meta ads (Ads Manager > "SOL - Living Forward Black Friday + Cyber Monday $99 - Nov 2026",
  // all sale ad sets Nov 26 to Dec 4; the Nov 24-26 warm-up ad set is shown separately)
  adSpend: 297.04,
  adBudget: 430,
  adVisits: 1691,         // Landing page views
  adReach: 7219,
  adCostPerVisit: 0.18,
  adRunsThrough: "Runs through Friday, December 4",
  adPreview: "previews/ad-holiday-thru-friday.jpg",
  warmupVisits: 242       // Warm-up video ad, Tuesday to Thursday before the holiday price
};
