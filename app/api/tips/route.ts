import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    message: 'This is a sample route handler for interns.',
    tips: [
      'Use app/page.tsx for pages in the App Router.',
      'Use components/ for reusable UI.',
      'Use lib/ for helpers and constants.',
      'Use types/ for TypeScript models.',
    ],
  });
}
