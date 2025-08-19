'use client';

import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
    const { username } = params;
    return NextResponse.json({ message: `Profile Page: ${username}` });
}