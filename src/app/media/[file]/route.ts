import { prisma } from "@/app/lib/prisma";
import { MEDIA_URL_PREFIX, PDF_MIME, readMediaFile } from "@/lib/media/storage";

/*
 * Serves files uploaded in the admin Media library: /media/<random>.webp
 * (images) and /media/<random>.pdf (publication documents).
 * Only names that match the stored-file pattern are read (see
 * src/lib/media/storage.ts), so no other file on the server can be reached.
 *
 * PDFs are always sent as a download ("attachment"), so they open in the
 * reader's PDF viewer, not as a page of this website.
 */

/** Download name for a PDF: the uploaded file's own name, made safe for the header. */
async function pdfDownloadName(fileName: string): Promise<string> {
  const media = await prisma.media.findUnique({ where: { path: `${MEDIA_URL_PREFIX}${fileName}` }, select: { originalName: true } });
  let name = (media?.originalName ?? "document").replace(/[\u0000-\u001f\u007f"\\/]/g, "").trim();
  if (!name.toLowerCase().endsWith(".pdf")) name += ".pdf";
  return name;
}

function contentDisposition(name: string): string {
  const ascii = name.replace(/[^\x20-\x7e]/g, "_");
  return `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(name)}`;
}
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const data = await readMediaFile(file);

  if (!data) {
    return new Response("Not found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Content-Type-Options": "nosniff" },
    });
  }

  if (file.endsWith(".pdf")) {
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": PDF_MIME,
        "Content-Length": String(data.length),
        "Content-Disposition": contentDisposition(await pdfDownloadName(file)),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  if (file.endsWith(".svg")) {
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": "image/svg+xml",
        "Content-Length": String(data.length),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        // even opened directly, a drawing can run nothing and load nothing
        "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      },
    });
  }

  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": "image/webp",
      "Content-Length": String(data.length),
      // Every upload gets a new name, so a file never changes: cache it for a year.
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}
