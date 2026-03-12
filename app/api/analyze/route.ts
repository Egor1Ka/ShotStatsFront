import { jwtVerify } from "jose";
import { NextRequest, NextResponse } from "next/server";

const getPythonUrl = (): string =>
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const getJwtSecret = (): Uint8Array =>
  new TextEncoder().encode(process.env.JWT_SECRET ?? "dev-secret-change-in-production");

const verifyAccessToken = async (token: string): Promise<boolean> => {
  try {
    await jwtVerify(token, getJwtSecret());
    return true;
  } catch {
    return false;
  }
};

/** Прокси: пересылаем сырое тело и Content-Type на бэкенд. */
export async function POST(request: NextRequest) {
  try {
    const accessToken = request.cookies.get("accessToken")?.value ?? "";
    const isAuthenticated = await verifyAccessToken(accessToken);

    if (!isAuthenticated) {
      return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });
    }

    const contentType = request.headers.get("content-type") ?? "";
    const body = await request.arrayBuffer();

    if (body.byteLength === 0) {
      return NextResponse.json(
        { detail: "Empty body — возможно, файл слишком большой или не загрузился" },
        { status: 400 }
      );
    }

    const backendUrl = `${getPythonUrl()}/analyze`;
    const headers: Record<string, string> = {
      "Content-Type": contentType || "application/octet-stream",
    };

    const response = await fetch(backendUrl, {
      method: "POST",
      body,
      headers,
    });

    const text = await response.text();
    if (!response.ok) {
      return new NextResponse(text, {
        status: response.status,
        headers: { "Content-Type": "application/json" },
      });
    }

    const data = JSON.parse(text) as Record<string, unknown>;
    return NextResponse.json(data);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed";
    return NextResponse.json({ detail: message }, { status: 500 });
  }
}
