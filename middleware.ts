import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { checkServerSession } from "./lib/api/serverApi";
import { parse } from "cookie";

// масив приватних маршрутів
const privateRoutes = ["/profile"];
const authRoutes = ["/sign-in", "/sign-up"];

export async function middleware(request: NextRequest) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  const refreshToken = cookieStore.get("refreshToken")?.value;

  // Шлях, на який користувач намагається перейти
  const { pathname } = request.nextUrl;

  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
  const isPrivateRoute = privateRoutes.some((route) =>
    pathname.startsWith(route)
  );
  // if (isPrivateRoute) {
  if (!accessToken) {
    if (refreshToken) {
      // Якщо accessToken відсутній, але є refreshToken — потрібно перевірити сесію навіть для маршруту аутентифікації,
      // адже сесія може залишатися активною, і тоді потрібно заборонити доступ до маршруту аутентифікації.
      // Отримуємо нові cookie / silent authentication
      const data = await checkServerSession();
      const setCookie = data.headers["set-cookie"];

      if (setCookie) {
        const cookieArray = Array.isArray(setCookie) ? setCookie : [setCookie];
        for (const cookieStr of cookieArray) {
          const parsed = parse(cookieStr);
          const options = {
            expires: parsed.Expires ? new Date(parsed.Expires) : undefined,
            path: parsed.Path,
            maxAge: Number(parsed["Max-Age"]),
          };
          if (parsed.accessToken)
            cookieStore.set("accessToken", parsed.accessToken, options);
          if (parsed.refreshToken)
            cookieStore.set("refreshToken", parsed.refreshToken, options);
        }
        // Якщо сесія все ще активна:
        // для приватного маршруту — виконуємо редірект на головну.
        if (isAuthRoute) {
          return NextResponse.redirect(new URL("/", request.url), {
            headers: {
              Cookie: cookieStore.toString(),
            },
          });
        }
        // для приватного маршруту — дозволяємо доступ
        if (isPrivateRoute) {
          return NextResponse.next({
            headers: {
              Cookie: cookieStore.toString(),
            },
          });
        }
        // важливо — передаємо нові cookie далі, щоб оновити їх у браузері
        // return NextResponse.next({
        //   headers: {
        //     Cookie: cookieStore.toString(),
        //   },
        // });
      }
    }
    // Якщо refreshToken або сесії немає:
    // маршрут аутентифікації — дозволяємо доступ
    if (isAuthRoute) {
      return NextResponse.next();
    }

    // приватний маршрут — редірект на сторінку входу
    if (isPrivateRoute) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    // немає жодного токена — редірект на сторінку входу
    // return NextResponse.redirect(new URL("/sign-in", request.url));
  }
  // }
  // Якщо accessToken існує:
  // приватний маршрут — виконуємо редірект на головну
  if (isAuthRoute) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  // приватний маршрут — дозволяємо доступ
  if (isPrivateRoute) {
    // маршрут аутентифікації або accessToken є — дозволяємо доступ
    return NextResponse.next();
  }
}
// вказуємо маршрути, до яких застосовується middleware
export const config = {
  matcher: ["/profile/:path*", "/sign-in", "/sign-up"],
};
