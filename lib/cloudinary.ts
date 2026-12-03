
import "server-only";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function getGalleryImages(): Promise<string[]> {
  const images: string[] = [];
  let nextCursor: string | undefined;

  do {
    const result = await cloudinary.api.resources({
      type: "upload",
      resource_type: "image",
      prefix: "trans-tour-green-monte/gallery/",
      max_results: 500,
      ...(nextCursor ? { next_cursor: nextCursor } : {}),
    });

    images.push(
      ...result.resources.map(
        (resource: { secure_url: string }) => resource.secure_url
      )
    );

    nextCursor = result.next_cursor;
  } while (nextCursor);

  return images;
}
