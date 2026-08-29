import { NextRequest, NextResponse } from "next/server";
import { AccessToken } from "livekit-server-sdk";

/**
 * POST /api/livekit/token
 *
 * Generates a valid LiveKit access token server-side using the API key/secret
 * from environment variables. This is the only secure way to create tokens —
 * they must never be generated on the client.
 *
 * Body: { roomName: string; identity: string; name?: string; isTeacher?: boolean }
 */
export async function POST(req: NextRequest) {
  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;
  const livekitUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL || process.env.LIVEKIT_URL;

  if (!apiKey || !apiSecret) {
    return NextResponse.json(
      { error: "LiveKit API credentials are not configured on the server." },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const { roomName, identity, name, isTeacher } = body as {
      roomName?: string;
      identity?: string;
      name?: string;
      isTeacher?: boolean;
    };

    if (!roomName || !identity) {
      return NextResponse.json(
        { error: "roomName and identity are required." },
        { status: 400 }
      );
    }

    const token = new AccessToken(apiKey, apiSecret, {
      identity,
      name: name || identity,
      ttl: "6h",
    });

    token.addGrant({
      room: roomName,
      roomJoin: true,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
      // Teachers get admin + recording privileges
      ...(isTeacher && {
        roomAdmin: true,
        roomRecord: true,
      }),
    });

    const jwt = await token.toJwt();

    return NextResponse.json({
      token: jwt,
      url: livekitUrl || "wss://lms-backend-w0jl6ep1.livekit.cloud",
      room_name: roomName,
      identity,
      is_teacher: !!isTeacher,
    });
  } catch (err) {
    console.error("LiveKit token generation error:", err);
    return NextResponse.json(
      { error: "Failed to generate LiveKit token." },
      { status: 500 }
    );
  }
}
