import { NextRequest, NextResponse } from "next/server";

const API_ROOT =
  process.env.API_ROOT?.replace(/\/$/, "") ||
  "https://admin.khalilbiryanijamaica.com";

type RouteContext = {
  params: Promise<{ path?: string[] }>;
};

async function proxy(request: NextRequest, context: RouteContext) {
  const { path = [] } = await context.params;
  const upstreamPath = path[0] === "v1" ? path.slice(1) : path;
  const upstreamUrl = new URL(`${API_ROOT}/api/v1/${upstreamPath.join("/")}`);
  upstreamUrl.search = request.nextUrl.search;

  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("content-length");
  headers.delete("cookie");
  const authToken = request.cookies.get("auth_token")?.value;
  const guestToken = request.cookies.get("guest_cart_token")?.value;
  if (authToken) headers.set("Authorization", `Bearer ${authToken}`);
  if (guestToken) headers.set("X-Guest-Cart-Token", guestToken);

  if (
    request.method === "POST" &&
    upstreamPath[0] === "cart" &&
    upstreamPath[1] === "merge" &&
    !guestToken
  ) {
    return new NextResponse(null, {
      status: 204,
      headers: { "Cache-Control": "no-store" },
    });
  }

  let body =
    request.method === "GET" || request.method === "HEAD"
      ? undefined
      : await request.text();
  if (
    request.method === "POST" &&
    upstreamPath[0] === "cart" &&
    upstreamPath[1] === "merge" &&
    guestToken
  ) {
    let mergeBody: Record<string, unknown> = {};
    try {
      mergeBody = body ? (JSON.parse(body) as Record<string, unknown>) : {};
    } catch {
      return NextResponse.json(
        { message: "Invalid cart merge request body." },
        { status: 400 },
      );
    }
    body = JSON.stringify({ ...mergeBody, guest_token: guestToken });
  }

  let response: Response;
  try {
    response = await fetch(upstreamUrl, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
  } catch (error) {
    const timedOut =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");
    return NextResponse.json(
      {
        message: timedOut
          ? "The storefront API took too long to respond."
          : "The storefront API could not be reached.",
        code: timedOut ? "UPSTREAM_TIMEOUT" : "UPSTREAM_UNAVAILABLE",
      },
      { status: timedOut ? 504 : 502 },
    );
  }

  const responseBody = await response.text();
  const result = new NextResponse(
    responseBody || null,
    {
      status: response.status,
      headers: {
        "Content-Type": response.headers.get("content-type") || "application/json",
        "Cache-Control": "no-store",
      },
    },
  );

  const setCookie = response.headers.get("set-cookie");
  if (setCookie) result.headers.set("set-cookie", setCookie);

  const guestCookieToken = setCookie?.match(
    /(?:^|,\s*)guest_cart_token=([^;,\s]+)/i,
  )?.[1];
  if (responseBody) {
    try {
      const payload = JSON.parse(responseBody) as {
        data?: {
          cart?: {
            guest_cart_token?: string;
          };
          access_token?: string;
          accessToken?: string;
          token?: string;
          guest_cart_token?: string;
        };
        access_token?: string;
        accessToken?: string;
        token?: string;
        guest_cart_token?: string;
      };
      const accessToken =
        payload.access_token ||
        payload.accessToken ||
        payload.token ||
        payload.data?.access_token ||
        payload.data?.accessToken ||
        payload.data?.token;
      const guestToken =
        response.headers.get("x-guest-cart-token") ||
        payload.guest_cart_token ||
        payload.data?.guest_cart_token ||
        payload.data?.cart?.guest_cart_token;

      if (accessToken) {
        result.cookies.set("auth_token", accessToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60 * 24 * 7,
        });
      }
      if (guestToken) {
        result.cookies.set("guest_cart_token", guestToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60 * 24 * 30,
        });
      }
    } catch {
      // Non-JSON upstream responses are still forwarded unchanged.
    }

    if (
      (response.ok &&
        upstreamPath[0] === "auth" &&
        (upstreamPath[1] === "logout" ||
          upstreamPath[1] === "reset-password")) ||
      (response.status === 401 && authToken)
    ) {
      result.cookies.set("auth_token", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
      });
    }
  }

  if (guestCookieToken) {
    result.cookies.set("guest_cart_token", guestCookieToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }

  return result;
}

export function GET(request: NextRequest, context: RouteContext) {
  return proxy(request, context);
}

export function POST(request: NextRequest, context: RouteContext) {
  return proxy(request, context);
}

export function PUT(request: NextRequest, context: RouteContext) {
  return proxy(request, context);
}

export function PATCH(request: NextRequest, context: RouteContext) {
  return proxy(request, context);
}

export function DELETE(request: NextRequest, context: RouteContext) {
  return proxy(request, context);
}
