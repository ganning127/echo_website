export interface CalendarPage {
  slug: string;
  title: string;
  preview: string;
  pdf: string;
}

export const calendarPages: CalendarPage[] = [
  {
    slug: "2027/jan",
    title: "January 2027",
    preview: "/calendar/2027/jan/preview.png",
    pdf: "/calendar/2027/jan/ECHO_Calendar_JAN 2027.pdf",
  },
];
