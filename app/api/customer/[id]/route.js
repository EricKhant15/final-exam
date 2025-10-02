import dbConnect from "@/lib/db";
import Customer from "@/models/Customer";

export async function GET(req, { params }) {
  await dbConnect();
  const customer = await Customer.findById(params.id);
  return Response.json(customer);
}

export async function PUT(req, { params }) {
  await dbConnect();
  const body = await req.json();
  const customer = await Customer.findByIdAndUpdate(params.id, body, { new: true });
  return Response.json(customer);
}

export async function DELETE(req, { params }) {
  await dbConnect();
  await Customer.findByIdAndDelete(params.id);
  return Response.json({ message: "Customer deleted" });
}
