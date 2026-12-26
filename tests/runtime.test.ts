import { afterEach, describe, expect, it, vi } from "vitest";
import { unlink } from "node:fs/promises";
import path from "node:path";
import { getUploadDirectory } from "../src/lib/upload-storage";

const baseUrl = process.env.TEST_BASE_URL;

if (!baseUrl) {
  throw new Error("TEST_BASE_URL must point to the running app.");
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("public runtime assets", () => {
  it("serves the home page and every script referenced by it", async () => {
    const homeResponse = await fetch(baseUrl);
    expect(homeResponse.status).toBe(200);

    const html = await homeResponse.text();
    const scriptPaths = [
      ...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g),
    ].map((match) => match[1]);

    expect(scriptPaths.length).toBeGreaterThan(0);

    const scriptResponses = await Promise.all(
      scriptPaths.map((path) => fetch(new URL(path, baseUrl))),
    );

    for (const response of scriptResponses) {
      expect(response.status).toBe(200);
    }
  });

  it("redirects the conventional favicon URL to an existing PNG", async () => {
    const response = await fetch(new URL("/favicon.ico", baseUrl));

    expect(response.status).toBe(200);
    expect(new URL(response.url).pathname).toBe("/images/logos/favicon-32.png");
    expect(response.headers.get("content-type")).toContain("image/png");
  });

  it("rejects an unknown admin account without returning a server error", async () => {
    const response = await fetch(new URL("/api/auth/login", baseUrl), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "admin-diagnostic@example.invalid",
        password: "invalid-diagnostic-only",
      }),
    });

    expect(response.status).toBe(401);
  });

  it("keeps the login page reachable with a stale session cookie", async () => {
    const response = await fetch(new URL("/admin/login", baseUrl), {
      headers: { Cookie: "auth-token=invalid-diagnostic-only" },
    });

    expect(response.status).toBe(200);
    expect(new URL(response.url).pathname).toBe("/admin/login");
  });

  it("expires an invalid admin session cookie", async () => {
    const response = await fetch(new URL("/api/auth/me", baseUrl), {
      headers: { Cookie: "auth-token=invalid-diagnostic-only" },
    });

    expect(response.status).toBe(401);
    expect(response.headers.get("set-cookie")).toContain("auth-token=");
    expect(response.headers.get("set-cookie")).toContain("1970");
  });

  it("returns not found for an unsaved default slide id", async () => {
    const response = await fetch(new URL("/api/admin/welcome-slides/-1", baseUrl), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });

    expect(response.status).toBe(404);
  });

  it("serves an uploaded welcome slide image from its returned URL", async () => {
    const formData = new FormData();
    formData.append(
      "file",
      new Blob([Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j8ioAAAAASUVORK5CYII=", "base64")], {
        type: "image/png",
      }),
      "runtime-test.png",
    );
    formData.append("folder", "welcome-slides");

    let uploadedFilename: string | undefined;
    try {
      const uploadResponse = await fetch(new URL("/api/upload", baseUrl), {
        method: "POST",
        body: formData,
      });
      expect(uploadResponse.status).toBe(200);

      const upload = await uploadResponse.json();
      uploadedFilename = upload.filename;
      expect(upload.url).toBe(`/uploads/welcome-slides/${uploadedFilename}`);

      const imageResponse = await fetch(new URL(upload.url, baseUrl));
      expect(imageResponse.status).toBe(200);
    } finally {
      if (uploadedFilename) {
        await unlink(
          path.join(
            process.cwd(),
            "public",
            "uploads",
            "welcome-slides",
            uploadedFilename,
          ),
        );
      }
    }
  });

  it("uses a served upload directory for local production on Windows", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("UPLOAD_DIR", "");

    expect(getUploadDirectory("welcome-slides")).toBe(
      process.platform === "win32"
        ? path.join(process.cwd(), "public", "uploads", "welcome-slides")
        : path.join("/home/corazon2/public_html/uploads", "welcome-slides"),
    );
  });

  it("keeps standalone production uploads in the project public directory", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("UPLOAD_DIR", "");

    expect(
      getUploadDirectory(
        "welcome-slides",
        path.join(process.cwd(), ".next", "standalone"),
      ),
    ).toBe(
      process.platform === "win32"
        ? path.join(process.cwd(), "public", "uploads", "welcome-slides")
        : path.join("/home/corazon2/public_html/uploads", "welcome-slides"),
    );
  });
});
