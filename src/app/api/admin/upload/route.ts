import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { getAdminSessionFromCookies } from "@/lib/admin-auth";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/webp": "webp",
};

interface CloudinaryCreds {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
  folder: string;
}

function getCloudinaryCredentials(): CloudinaryCreds | null {
  const folder = process.env.CLOUDINARY_FOLDER?.trim() || "web-kkse/landing";

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
  if (cloudName && apiKey && apiSecret) {
    return { cloudName, apiKey, apiSecret, folder };
  }

  const cloudinaryUrl = process.env.CLOUDINARY_URL?.trim();
  if (cloudinaryUrl) {
    try {
      const parsed = new URL(cloudinaryUrl);
      if (parsed.hostname && parsed.username && parsed.password) {
        return {
          cloudName: parsed.hostname,
          apiKey: decodeURIComponent(parsed.username),
          apiSecret: decodeURIComponent(parsed.password),
          folder,
        };
      }
    } catch {
      return null;
    }
  }

  return null;
}

async function uploadToCloudinary(
  file: File,
  ext: string,
  creds: CloudinaryCreds
): Promise<{ url: string; publicId: string }> {
  const timestamp = Math.floor(Date.now() / 1000);
  const toSign = `folder=${creds.folder}&timestamp=${timestamp}${creds.apiSecret}`;
  const signature = crypto.createHash("sha1").update(toSign).digest("hex");

  const arrayBuffer = await file.arrayBuffer();
  const bodyForm = new FormData();
  bodyForm.append("file", new Blob([arrayBuffer], { type: file.type }), file.name || `lse.${ext}`);
  bodyForm.append("api_key", creds.apiKey);
  bodyForm.append("timestamp", String(timestamp));
  bodyForm.append("folder", creds.folder);
  bodyForm.append("signature", signature);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(creds.cloudName)}/image/upload`,
    {
      method: "POST",
      body: bodyForm,
    }
  );

  const data = (await res.json()) as {
    secure_url?: string;
    public_id?: string;
    error?: { message?: string };
  };

  if (!res.ok || !data.secure_url) {
    throw new Error(data.error?.message || "Cloudinary menolak upload gambar.");
  }

  return {
    url: data.secure_url,
    publicId: data.public_id ?? "",
  };
}

export async function POST(req: NextRequest) {
  const session = getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File gambar tidak ditemukan." }, { status: 400 });
    }
    if (!ALLOWED_EXT[file.type]) {
      return NextResponse.json({ error: "Format harus PNG, JPG, atau WEBP." }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "Ukuran gambar maksimal 5MB." }, { status: 400 });
    }

    const ext = ALLOWED_EXT[file.type];
    const cloudinary = getCloudinaryCredentials();

    if (cloudinary) {
      const uploaded = await uploadToCloudinary(file, ext, cloudinary);
      return NextResponse.json({
        status: "success",
        url: uploaded.url,
        publicId: uploaded.publicId,
      });
    }

    if (process.env.VERCEL) {
      return NextResponse.json(
        {
          error:
            "Cloudinary belum dikonfigurasi di environment variables Vercel (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET).",
        },
        { status: 500 }
      );
    }

    const filename = `lse-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });
    const arrayBuffer = await file.arrayBuffer();
    await fs.writeFile(path.join(uploadsDir, filename), Buffer.from(arrayBuffer));

    return NextResponse.json({ status: "success", url: `/uploads/${filename}` });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal mengupload gambar." },
      { status: 500 }
    );
  }
}
