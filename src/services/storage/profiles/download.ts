import { fetch } from "expo/fetch";
import { File, Directory, Paths } from "expo-file-system";

export async function downloadProfileImage(
    profileImageUri: string,
    userId: string
) {
    try {
        const response = await fetch(profileImageUri);

        if (!response.ok) {
            throw new Error("Failed to download profile image");
        }

        const contentType = response.headers
            .get("content-type")
            ?.split(";")[0];

        const extensions: Record<string, string> = {
            "image/jpeg": ".jpg",
            "image/png": ".png",
            "image/webp": ".webp"
        };

        const extension = contentType
            ? extensions[contentType]
            : undefined;

        if (!extension) {
            throw new Error("Unsupported image format");
        }

        const destination = new Directory(
            Paths.document,
            "Mivon",
            userId,
            "profiles"
        );

        destination.create({
            idempotent: true,
            intermediates: true
        });

        const file = new File(destination, `profile${extension}`);

        await file.write(await response.bytes());

        return file.uri;

    } catch (error) {
        console.error("Failed to download profile image:", error);
        throw error;
    }
}