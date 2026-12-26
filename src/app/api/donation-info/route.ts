import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { PAYMENT_INFO } from '@/lib/constants';

export const dynamic = 'force-dynamic';

const FALLBACK_DONATION = {
  id: 0,
  title: 'Donaciones y Aportes Parroquiales',
  subtitle: 'Apoya a nuestra comunidad parroquial',
  bank_name: PAYMENT_INFO.banco,
  account_type: 'Cuenta Corriente',
  account_number: PAYMENT_INFO.cuenta,
  cci: PAYMENT_INFO.cci,
  account_holder: PAYMENT_INFO.titular,
  purpose_title: 'Tu Apoyo Marca la Diferencia',
  purpose_description: 'Tus donaciones nos permiten continuar con nuestra misión pastoral, mantener los servicios religiosos y apoyar a nuestra comunidad.',
  purpose_image_url: null,
  is_active: true,
};

export async function GET() {
  try {
    const result = await query(`
      SELECT * FROM donation_info 
      WHERE is_active = true 
      ORDER BY created_at DESC 
      LIMIT 1
    `);

    const data = result.rows[0] || FALLBACK_DONATION;

    return NextResponse.json({
      success: true,
      data: data,
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    console.error('Error fetching donation info:', error);
    // Return fallback data instead of error
    return NextResponse.json({
      success: true,
      data: FALLBACK_DONATION,
    });
  }
}
