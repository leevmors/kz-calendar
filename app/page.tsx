import { CalendarContainer } from "@/components/calendar/calendar-container";

export default function Home() {
  return (
    <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <CalendarContainer />
    </main>
  );
}
