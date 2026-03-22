import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const imageFile = formData.get("image_file") as File;

    if (!imageFile) {
      return NextResponse.json(
        { error: "No image file provided" },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Create new FormData for remove.bg API
    const removeBgFormData = new FormData();
    const blob = new Blob([buffer], { type: imageFile.type });
    removeBgFormData.append("image_file", blob, imageFile.name);
    removeBgFormData.append("size", "auto");

    // Call remove.bg API
    // Note: In production, use environment variable for API key
    const apiKey = process.env.REMOVE_BG_API_KEY || "YOUR_API_KEY";
    
    const response = await fetch("https://api.remove.bg/v1.0/removebg", {
      method: "POST",
      headers: {
        "X-Api-Key": apiKey,
      },
      body: removeBgFormData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("remove.bg API error:", errorText);
      return NextResponse.json(
        { error: "Failed to remove background" },
        { status: 500 }
      );
    }

    // Return the processed image
    const processedImage = await response.blob();
    
    return new NextResponse(processedImage, {
      headers: {
        "Content-Type": "image/png",
      },
    });
  } catch (error) {
    console.error("Error processing image:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
