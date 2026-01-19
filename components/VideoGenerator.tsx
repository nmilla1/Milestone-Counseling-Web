import React, { useState, useEffect } from 'react';
import { Play, Loader2, Sparkles, Film, AlertCircle } from 'lucide-react';
import { generateHostHomeVideo } from '../services/videoService';

const PRESET_PROMPTS = [
  "Cinematic shot of a happy multi-generational family having dinner together at a warm wooden table, soft lighting, 4k",
  "A diverse group of people walking in a beautiful Utah mountain park during autumn, talking and smiling, realistic style",
  "A cozy living room scene with a family playing board games together, laughter and joy, warm atmosphere",
  "Two friends sitting on a porch at sunset drinking tea, peaceful and supportive environment"
];

const LOADING_MESSAGES = [
  "Setting the scene...",
  "Adjusting the lighting...",
  "Directing the actors...",
  "Rendering joy...",
  "Adding the finishing touches..."
];

const VideoGenerator: React.FC = () => {
  const [hasKey, setHasKey] = useState(false);
  const [prompt, setPrompt] = useState(PRESET_PROMPTS[0]);
  const [customPrompt, setCustomPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);

  useEffect(() => {
    checkKey();
  }, []);

  // Rotate loading messages
  useEffect(() => {
    let interval: any;
    if (isGenerating) {
      interval = setInterval(() => {
        setLoadingMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const checkKey = async () => {
    if ((window as any).aistudio) {
      const has = await (window as any).aistudio.hasSelectedApiKey();
      setHasKey(has);
    }
  };

  const handleConnect = async () => {
    try {
      if ((window as any).aistudio) {
        const success = await (window as any).aistudio.openSelectKey();
        // Race condition mitigation: assume success if dialog closes without error logic triggering immediately
        // In a real app, we might wait, but for this demo flow we optimistically set true
        setHasKey(true);
      }
    } catch (e) {
      console.error(e);
      setError("Could not connect API key. Please try again.");
    }
  };

  const handleGenerate = async () => {
    const finalPrompt = customPrompt.trim() || prompt;
    setIsGenerating(true);
    setError(null);
    setVideoUrl(null);

    try {
      // Re-check key right before generation to be safe
      const has = await (window as any).aistudio.hasSelectedApiKey();
      if (!has) {
        await handleConnect();
      }

      const url = await generateHostHomeVideo(finalPrompt);
      setVideoUrl(url);
    } catch (err: any) {
      if (err.message && err.message.includes("Requested entity was not found")) {
         setHasKey(false);
         setError("API Key session expired. Please connect again.");
      } else {
         setError("We couldn't generate the video right now. Please try again later.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="py-20 bg-white border-y border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Sparkles className="h-4 w-4" />
            <span>AI Experience</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
            Visualize the Impact
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Use our AI video generator to envision the warmth and connection of a Milestone Host Home. Create a short clip to see what shared life looks like.
          </p>
        </div>

        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Controls Side */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              {!hasKey ? (
                <div className="text-center space-y-6">
                  <Film className="h-16 w-16 text-primary-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white">Start Creation Studio</h3>
                  <p className="text-slate-400">
                    To generate high-quality videos with Veo, you need to connect a paid API key. 
                    <br/><span className="text-xs text-slate-500 mt-2 block">(See <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="underline hover:text-white">billing docs</a> for details)</span>
                  </p>
                  <button 
                    onClick={handleConnect}
                    className="w-full bg-primary-600 text-white font-bold py-4 rounded-xl hover:bg-primary-700 transition-all shadow-lg hover:shadow-primary-500/30 text-lg"
                  >
                    Connect API Key
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <label className="block text-primary-200 text-sm font-medium mb-3">Choose a Scene</label>
                    <div className="space-y-3">
                      {PRESET_PROMPTS.map((p, idx) => (
                        <button
                          key={idx}
                          onClick={() => { setPrompt(p); setCustomPrompt(""); }}
                          className={`w-full text-left p-3 rounded-lg text-sm transition-all border ${
                            prompt === p && !customPrompt 
                              ? 'bg-primary-900/50 border-primary-500 text-white' 
                              : 'bg-slate-800 border-transparent text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          {p.substring(0, 60)}...
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-primary-200 text-sm font-medium mb-2">Or Describe Your Own</label>
                    <textarea
                      value={customPrompt}
                      onChange={(e) => setCustomPrompt(e.target.value)}
                      placeholder="E.g. A happy family gardening together in the summer..."
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary-500 outline-none text-sm h-24 resize-none"
                    />
                  </div>

                  {error && (
                    <div className="bg-red-900/20 border border-red-500/50 text-red-200 p-3 rounded-lg text-sm flex items-center gap-2">
                      <AlertCircle className="h-4 w-4" />
                      {error}
                    </div>
                  )}

                  <button 
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white font-bold py-4 rounded-xl hover:from-primary-500 hover:to-primary-400 transition-all shadow-lg hover:shadow-primary-500/30 text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Play className="h-5 w-5 fill-current" />
                        Generate Video
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Display Side */}
            <div className="bg-black/40 min-h-[400px] lg:min-h-full flex items-center justify-center relative border-t lg:border-t-0 lg:border-l border-slate-800">
              {isGenerating ? (
                <div className="text-center p-8">
                  <div className="relative w-20 h-20 mx-auto mb-6">
                    <div className="absolute inset-0 border-4 border-slate-700 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-primary-500 rounded-full border-t-transparent animate-spin"></div>
                    <Film className="absolute inset-0 m-auto h-8 w-8 text-white animate-pulse" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Creating Magic</h3>
                  <p className="text-primary-200 text-sm animate-pulse">{LOADING_MESSAGES[loadingMsgIndex]}</p>
                  <p className="text-slate-500 text-xs mt-8">This typically takes 1-2 minutes.</p>
                </div>
              ) : videoUrl ? (
                <div className="w-full h-full flex flex-col">
                  <video 
                    src={videoUrl} 
                    controls 
                    autoPlay 
                    loop 
                    className="w-full h-full object-contain max-h-[500px]"
                  />
                  <div className="p-4 bg-slate-900 border-t border-slate-800 flex justify-between items-center">
                     <span className="text-slate-400 text-sm">Generated with Veo</span>
                     <a href={videoUrl} download="milestone-vision.mp4" className="text-primary-400 hover:text-primary-300 text-sm font-medium">Download</a>
                  </div>
                </div>
              ) : (
                <div className="text-center p-8 opacity-40">
                  <div className="bg-slate-800 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="h-10 w-10 text-white ml-1" />
                  </div>
                  <p className="text-white font-medium">Your video will appear here</p>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoGenerator;