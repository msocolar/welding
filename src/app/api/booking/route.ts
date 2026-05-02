import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, date, serviceType, details, culqiToken } = body;

    // Validar datos básicos
    if (!name || !email || !date) {
        return NextResponse.json({ error: "Faltan datos obligatorios." }, { status: 400 });
    }

    // Insertar en la base de datos (SQLite en este caso, fácilmente migrable a PostgreSQL)
    const booking = await prisma.booking.create({
      data: {
        name,
        email,
        date: new Date(date),
        serviceType,
        details: details || "Ninguno",
        status: culqiToken ? 'CONFIRMED' : 'PENDING',
      },
    });

    return NextResponse.json({ success: true, bookingId: booking.id });
  } catch (error: any) {
    console.error("Booking Error:", error);
    return NextResponse.json({ error: 'Error procesando reserva.' }, { status: 500 });
  }
}
