import { NextResponse } from 'next/server';

const TOKEN =
  'patd2rUdBDARTz97o.5167633e9df540f150eb4d33864576aebd6ff07b71cad3d973854feabe5fc851';
const BASE_ID = 'appaeBeXzKUlN2sPu';

export async function GET() {
  try {
    // Fetch radios
    const radiosRes = await fetch(
      `https://api.airtable.com/v0/${BASE_ID}/Radios`,
      { headers: { Authorization: `Bearer ${TOKEN}` } }
    );
    const radiosData = await radiosRes.json();

    // Fetch programas
    const programasRes = await fetch(
      `https://api.airtable.com/v0/${BASE_ID}/Programas`,
      { headers: { Authorization: `Bearer ${TOKEN}` } }
    );
    const programasData = await programasRes.json();

    return NextResponse.json({
      radios: radiosData.records,
      programas: programasData.records,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching data' }, { status: 500 });
  }
}
