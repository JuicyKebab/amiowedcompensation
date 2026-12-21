import HolidayPage, { holidayMetadata } from "@/components/HolidayPage";

export const metadata = holidayMetadata("tui");

export default function Page() {
  return <HolidayPage slug="tui" />;
}
