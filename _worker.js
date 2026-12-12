export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html") || request.method === "HEAD") {
      return response;
    }

    let html = await response.text();
    const start = html.indexOf("/* CONCEPTO VISUAL B");
    const end = html.indexOf("/* EXTENSIÓN REGIONAL", start);

    // Restore the original offline visual system while keeping the Region 6 additions.
    if (start !== -1 && end !== -1) {
      html = html.slice(0, start) + html.slice(end);
    }
    html = html.replace(
      "<title>Little League Softball | Región 6 · México — V2.0</title>",
      "<title>Little League Softball | Región 6 · México</title>"
    );

    const headers = new Headers(response.headers);
    headers.delete("content-length");
    headers.delete("content-encoding");
    headers.delete("etag");

    return new Response(html, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }
};