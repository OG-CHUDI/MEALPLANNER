import type { Metadata } from 'next';
import './globals.css';
import { MealPlannerProvider } from '@/context/meal-planner-context';

export const metadata: Metadata = {
  title: 'MealPlanner – Plan your week in minutes',
  description:
    'Plan your meals for the week, save your favorites, and generate a shopping list in minutes.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <MealPlannerProvider>{children}</MealPlannerProvider>
      </body>
    </html>
  );
}
