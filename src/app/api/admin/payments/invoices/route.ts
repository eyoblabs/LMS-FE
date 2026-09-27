import { NextRequest, NextResponse } from "next/server";
import { initialInvoices } from "../paymentsAuxData";
import { InvoiceRecord } from "@/types/admin/payments";

const invoicesDb: InvoiceRecord[] = [...initialInvoices];

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.toLowerCase().trim() || "";
    let filtered = invoicesDb;

    if (search) {
      filtered = filtered.filter(
        (i) =>
          i.invoiceNumber.toLowerCase().includes(search) ||
          i.customerName.toLowerCase().includes(search) ||
          i.customerEmail.toLowerCase().includes(search)
      );
    }
    return NextResponse.json({ success: true, data: filtered });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching invoices", error: String(error) }, { status: 500 });
  }
}
