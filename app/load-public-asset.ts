import { readFile } from "node:fs/promises";
import { join } from "node:path";

type AssetsBinding = {
  fetch: (input: RequestInfo | URL) => Promise<Response>;
};

export async function loadPublicAsset(relativePath: string): Promise<Buffer> {
  try {
    return await readFile(join(process.cwd(), "public", relativePath));
  } catch {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    const assets = (env as { ASSETS: AssetsBinding }).ASSETS;
    const response = await assets.fetch(
      `https://assets.local/${relativePath.replace(/^\//, "")}`
    );
    if (!response.ok) {
      throw new Error(`Unable to load public asset ${relativePath}`);
    }
    return Buffer.from(await response.arrayBuffer());
  }
}
