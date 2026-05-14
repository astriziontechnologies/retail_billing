import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  const session    = request.cookies.get('demo_session')
  const isAuthPage = request.nextUrl.pathname.startsWith('/login')
  const isRoot     = request.nextUrl.pathname === '/'

  if (!session && !isAuthPage && !isRoot) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  if (session && isAuthPage) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
