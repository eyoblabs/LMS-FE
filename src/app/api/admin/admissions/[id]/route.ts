import { NextRequest, NextResponse } from "next/server";
import { admissionsDb } from "../admissionsData";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const application = admissionsDb.find((app) => app.id === id);

    if (!application) {
      return NextResponse.json(
        { success: false, message: "Application not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: application });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Error fetching application", error: String(error) },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const index = admissionsDb.findIndex((app) => app.id === id);

    if (index === -1) {
      return NextResponse.json(
        { success: false, message: "Application not found" },
        { status: 404 }
      );
    }

    const updates = await req.json();
    admissionsDb[index] = {
      ...admissionsDb[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: "Application updated successfully",
      data: admissionsDb[index],
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Error updating application", error: String(error) },
      { status: 400 }
    );
  }
}

export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const index = admissionsDb.findIndex((app) => app.id === id);

    if (index === -1) {
      return NextResponse.json(
        { success: false, message: "Application not found" },
        { status: 404 }
      );
    }

    const [deleted] = admissionsDb.splice(index, 1);
    return NextResponse.json({
      success: true,
      message: "Application removed",
      data: deleted,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Error deleting application", error: String(error) },
      { status: 500 }
    );
  }
}
