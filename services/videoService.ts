import { GoogleGenAI } from "@google/genai";

export const generateHostHomeVideo = async (prompt: string): Promise<string> => {
  // We re-instantiate here to ensure we capture the latest API key from the environment
  // or the selection dialog.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    // 1. Initiate the video generation
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    // 2. Poll for completion
    // Video generation takes time, so we loop until done.
    while (!operation.done) {
      // Wait 5 seconds before checking again
      await new Promise(resolve => setTimeout(resolve, 5000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    // 3. Retrieve the video URI
    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    
    if (!downloadLink) {
      throw new Error("No video URI returned from the API.");
    }

    // 4. Fetch the actual video blob
    // We must append the API key to the download link as per documentation
    const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    
    if (!videoResponse.ok) {
      throw new Error("Failed to download the generated video.");
    }

    const videoBlob = await videoResponse.blob();
    return URL.createObjectURL(videoBlob);

  } catch (error) {
    console.error("Video Generation Error:", error);
    throw error;
  }
};