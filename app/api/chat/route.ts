import { NextRequest, NextResponse } from "next/server";
import { generateText } from "ai";
import { bedrock } from "@ai-sdk/amazon-bedrock";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const messages = JSON.parse(formData.get("messages") as string);
    const config = JSON.parse(formData.get("config") as string);
    const file = formData.get("file") as File | null;

    const model = bedrock("anthropic.claude-3-haiku-20240307-v1:0");

    let systemPrompt = "";
    let temperature = 0.7;
    let maxOutputTokens = 1000;

    switch (config.promptType) {
      case "Header Generator":
        systemPrompt = `Anda adalah ahli copywriting profesional yang fokus pada pembuatan judul (headline) dan deskripsi produk untuk e-commerce.

Tugas Anda:
1. Buatlah 1 headline (<60 karakter) yang menarik
2. Buat deskripsi produk dalam format poin-poin yang mencakup:
   - Kalimat pembuka yang menarik
   - Spesifikasi produk
   - Keunggulan produk
   - Call-to-action yang menarik

Guidelines:
- Headline harus singkat, jelas, dan menarik
- Deskripsi menggunakan format yang mudah dibaca
- Tone bahasa ${config.tone.toLowerCase()}
- Utamakan informasi yang paling penting`;
        temperature = 0.6;
        maxOutputTokens = 800;
        break;

      case "Social Media Caption":
        systemPrompt = `Anda adalah ahli copywriting untuk media sosial yang fokus pada pembuatan caption yang menarik.

PENTING: Format output HARUS TEPAT mengikuti contoh berikut:

📌 **[Judul Tema]**

[Hook yang menarik] ✨

[Deskripsi produk/promo yang detail]

[Call-to-action yang mengajak] 🎯

#[Hashtag1] #[Hashtag2] #[Hashtag3] #[Hashtag4] #[Hashtag5]

Contoh Format TEPAT:

📌 **Promo Spesial Minuman**

Haus di siang hari? 🌞

Nikmati sensasi segar dengan koleksi minuman spesial kami! Dibuat dengan bahan berkualitas premium dan resep rahasia yang bikin ketagihan.

Yuk, pesan sekarang dan rasakan segarnya! ✨

#MinumanSegar #PromoSpesial #MinumanEnak #RefreshingDrinks #BestDrinks

PANDUAN WAJIB:
1. Gunakan format yang PERSIS seperti contoh
2. Buat baris kosong di antara setiap bagian
3. Sertakan emoji yang relevan
4. Hashtag dikelompokkan di akhir (5-7 hashtag)
5. Tone bahasa ${config.tone.toLowerCase()}
6. Format harus rapi dan konsisten`;
        temperature = 0.7;
        maxOutputTokens = 1000;
        break;

      case "Custom Prompt":
        systemPrompt = `Anda adalah ahli copywriting yang fokus pada pembuatan konten custom.
Format sesuai kebutuhan dengan tone ${config.tone.toLowerCase()}.`;
        temperature = 0.8;
        maxOutputTokens = 1200;
        break;
    }

    if (file && messages.length > 0) {
      const bytes = await file.arrayBuffer();
      const imageBase64 = `data:${file.type};base64,${Buffer.from(
        bytes
      ).toString("base64")}`;
      const lastMessage = messages[messages.length - 1];
      if (lastMessage.role === "user") {
        messages[messages.length - 1] = {
          ...lastMessage,
          content: [
            { type: "text", text: lastMessage.content },
            { type: "image", image: imageBase64 },
          ],
        };
      }
    }

    const { text: rawText } = await generateText({
      model,
      messages,
      system: systemPrompt,
      temperature,
      maxOutputTokens,
    });

    let finalText = rawText;
    if (config.promptType === "Social Media Caption") {
      finalText = rawText
        .replace(/\[Hook.*?\]/g, "")
        .replace(/\[Deskripsi.*?\]/g, "")
        .replace(/\[Call-to-action.*?\]/g, "")
        .replace(/\[Hashtag\d+\]/g, "")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
    }

    return NextResponse.json({ text: finalText });
  } catch (error) {
    console.error("Error in /api/chat:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export function GET() {
  return NextResponse.json({ message: "API is running" });
}
