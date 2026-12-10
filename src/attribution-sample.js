// Codex prepared this synthetic handler to test attribution of a signed file addition.
import { countInWindow } from "./window.js";

export async function POST(request) {
  let sample;
  try {
    sample = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { readings, lower, upper } = sample ?? {};
  if (!Array.isArray(readings) || !readings.every(Number.isFinite)) {
    return Response.json({ error: "Expected a list of finite readings" }, { status: 422 });
  }
  if (!Number.isFinite(lower) || !Number.isFinite(upper) || lower > upper) {
    return Response.json({ error: "Expected an ordered pair of finite bounds" }, { status: 422 });
  }

  return Response.json({ count: countInWindow(readings, lower, upper) });
}
