export type UpcomingStop = {
  city: string;
  country: string;
  startDate: string;
  endDate: string;
};

// Public city-level windows from Isaac's December itinerary.
// The supplied weekdays match 2026. Keep transport and accommodation details private.
// This is an editorial trip plan, separate from the published-tour Sheet exports.
export const upcomingTrip = {
  label: "December 2026",
  destinations: "Estonia, Latvia & Poland",
  introduction:
    "I’m planning walks in Tallinn, Riga and Poland this December. If you know a place I should see, or have an invitation in mind, I’d love to hear from you.",
  stops: [
    { city: "Tallinn", country: "Estonia", startDate: "2026-12-08", endDate: "2026-12-09" },
    { city: "Riga", country: "Latvia", startDate: "2026-12-10", endDate: "2026-12-10" },
    { city: "Kraków", country: "Poland", startDate: "2026-12-11", endDate: "2026-12-12" },
    { city: "Katowice", country: "Poland", startDate: "2026-12-13", endDate: "2026-12-13" },
    { city: "Wrocław", country: "Poland", startDate: "2026-12-14", endDate: "2026-12-15" },
    { city: "Warsaw", country: "Poland", startDate: "2026-12-16", endDate: "2026-12-17" },
    { city: "Gdańsk", country: "Poland", startDate: "2026-12-18", endDate: "2026-12-20" },
  ] satisfies UpcomingStop[],
};
