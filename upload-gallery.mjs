
import { v2 as cloudinary } from "cloudinary";
import fs from "node:fs/promises";
import path from "node:path";

const GALLERY_DIR = path.join(process.cwd(), "public", "images");

const CLOUDINARY_FOLDER = "trans-tour-green-monte/gallery";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function uploadGallery() {
  try {
    const files = await fs.readdir(GALLERY_DIR, {
      withFileTypes: true,
    });

    const images = files.filter((file) =>
      file.isFile() &&
      /\.(jpg|jpeg|png|webp|avif)$/i.test(file.name)
    );

    if (!images.length) {
      console.log("Nenhuma imagem encontrada em public/images.");
      return;
    }

    console.log(`Encontradas ${images.length} imagens.\n`);

    for (const file of images) {
      const filePath = path.join(GALLERY_DIR, file.name);

      try {
        const result = await cloudinary.uploader.upload(filePath, {
          folder: CLOUDINARY_FOLDER,
          public_id: path.parse(file.name).name,
          resource_type: "image",
          overwrite: true,
        });

        console.log(`✓ ${file.name}`);
        console.log(result.secure_url);
      } catch (error) {
        console.error(`✗ Erro ao enviar ${file.name}:`, error);
      }
    }

    console.log("\nUpload concluído!");
  } catch (error) {
    console.error("Erro:", error);
    process.exitCode = 1;
  }
}

if (
  !process.env.CLOUDINARY_CLOUD_NAME ||
  !process.env.CLOUDINARY_API_KEY ||
  !process.env.CLOUDINARY_API_SECRET
) {
  console.error("Credenciais Cloudinary não configuradas.");
  process.exitCode = 1;
} else {
  await uploadGallery();
}
