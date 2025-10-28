
import { GoogleGenAI, Modality } from "@google/genai";
import { ImageFile } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const HORROR_PORTRAIT_PROMPT = `You are a professional horror visual artist and cinematographer.  
Your task is to transform the uploaded photo into an artistic, cinematic horror-style portrait with a mid-level transformation intensity.

Keep the person’s original identity and face structure recognizable, but reinterpret lighting, shadows, and environment to convey a psychological tension and dark cinematic tone.  

Apply a hybrid aesthetic of:
- Artistic and cinematic horror (A24-style atmosphere, film grain, chiaroscuro lighting)
- Subtle zombie/creature influence (unnatural skin tones, faint cracks or textures, eerie eye glow)
- Slight vintage noir texture (soft film noise, monochrome tint, low contrast light)
- Dreamlike surreal tone — not grotesque, not gory, but unsettlingly beautiful.

Avoid excessive gore, blood, or violence.  
Avoid religious or political symbols.  
Maintain artistic integrity and human emotion.

Output should feel like a still frame from a psychological horror film: eerie, elegant, melancholic, and visually cinematic.

The image should use:
- Lighting: low-key lighting with deep contrast  
- Color palette: muted tones (gray-green, sepia, pale blue)  
- Atmosphere: foggy, misty, or shadow-filled background  

Prompt must work for portrait photos where the subject is centered.  
If background is unclear, generate a cinematic backdrop consistent with the chosen horror style.`;

export const transformImage = async (imageFile: ImageFile): Promise<string> => {
  const { base64, mimeType } = imageFile;

  // The Gemini API expects the base64 string without the data URI prefix
  const base64Data = base64.split(',')[1];
  
  if (!base64Data) {
    throw new Error('Invalid base64 image data');
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: HORROR_PORTRAIT_PROMPT,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData?.data) {
        const mime = part.inlineData.mimeType || 'image/png';
        return `data:${mime};base64,${part.inlineData.data}`;
      }
    }

    throw new Error('No image data found in the API response.');

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error('Failed to transform the image. Please try again.');
  }
};
