import HolidayPage, { holidayMetadata } from "@/components/HolidayPage";

export const metadata = holidayMetadata("jet2");

export default function Page() {
  return <HolidayPage slug="jet2" />;
}
