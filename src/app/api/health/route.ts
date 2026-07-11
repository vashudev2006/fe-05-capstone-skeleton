export async function GET() {
  return Response.json({
    ok: true,
    service: "FE-05 capstone skeleton",
    checkedAt: new Date().toISOString(),
    runtime: process.version,
    routes: ["/", "/about", "/roadmap", "/deploy", "/health"],
  });
}
