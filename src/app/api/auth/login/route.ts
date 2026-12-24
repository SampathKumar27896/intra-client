
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const backendRes = await fetch(
      `${process.env.BACKEND_API_BASE_URI}/api/login`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
        cache: 'no-store',
      },
    );

    const data = await backendRes.json();

    if (!backendRes.ok) {
      return NextResponse.json(data, {
        status: backendRes.status,
      });
    }
    console.log('LOGIN ROUTE EXECUTED');
    const token = data?.data?.token;
    console.log('Token available:', Boolean(token));

    if (!token) {
      return NextResponse.json(
        { message: 'Login succeeded, but no token was returned.' },
        { status: 500 },
      );
    }

    const response = NextResponse.json(data, {
      status: backendRes.status,
    });

    response.cookies.set('jwt', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60,
    });
console.log('JWT cookie added to response');
    return response;

  } catch (error: unknown) {
    console.error('Login route error:', error);

    return NextResponse.json(
      {
        message: error instanceof Error
          ? error.message
          : 'Internal Server Error',
      },
      { status: 500 },
    );
  }
}
