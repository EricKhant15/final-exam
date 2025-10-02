import db from "@/lib/db";            // same helper your skeleton uses
import Customer from "@/models/Customer";

export async function GET() {
  await db();                         // connect
  const docs = await Customer.find().lean();
  return Response.json(docs, { status: 200 });
}

export async function POST(request) {
  await db();
  const body = await request.json();
  const created = await Customer.create({
    name: body.name,
    dateOfBirth: body.dateOfBirth,
    memberNumber: body.memberNumber,
    interests: body.interests ?? "",
  });
  return Response.json(created, { status: 201 });
}
