import axios from "axios";
import { useState } from "react";
import { Upload, Image, Sparkles, Wand2, Copy } from "lucide-react";

const App = () => {
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [context, setContext] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [caption, setCaption] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (caption) {
      navigator.clipboard.writeText(caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const toBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setImage(file);

    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setCaption(null);
    try {
      if (!image) return;
      const base64Image = await toBase64(image);
      const res = await axios.post("http://localhost:5000/generate", {
        image: base64Image,
        context,
      });
      if (res.status === 200 && res.data.caption) {
        setCaption(res.data.caption);
      } else {
        setCaption("No caption generated.");
      }
    } catch (error) {
      setCaption("Error generating caption.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              Captionier
            </h1>
          </div>
          <p className="text-xl text-purple-100/80 max-w-2xl mx-auto">
            Transform your images into compelling stories with AI-powered
            captions
          </p>
        </div>

        {/* Main content area */}
        <div className="w-full max-w-4xl mx-auto">
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 shadow-2xl border border-white/20">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Image upload section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Image className="w-6 h-6 text-purple-300 object-contain" />
                  <h2 className="text-2xl font-semibold text-white">
                    Upload Image
                  </h2>
                </div>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    id="image-upload"
                  />
                  {!imagePreview ? (
                    <div className="border-2 border-dashed border-purple-400/50 rounded-2xl p-12 text-center hover:border-purple-400 transition-all duration-300 hover:bg-purple-500/10">
                      <Upload className="w-16 h-16 text-purple-300 mx-auto mb-4" />
                      <p className="text-xl text-purple-200 mb-2">
                        Drop your image here
                      </p>
                      <p className="text-purple-300/70">or click to browse</p>
                    </div>
                  ) : (
                    <div className="relative rounded-2xl overflow-hidden group w-full h-80 bg-black/10 flex items-center justify-center">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-contain rounded-2xl"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <p className="text-white font-medium">
                          Click to change image
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Context section */}
              <div className="space-y-4">
                <label
                  htmlFor="context"
                  className="flex items-center gap-3 text-xl font-semibold text-white"
                >
                  <Wand2 className="w-6 h-6 text-purple-300" />
                  Context & Style
                </label>
                <textarea
                  id="context"
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="Describe the mood, style, or specific details you want in the caption..."
                  rows={4}
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-purple-200/60 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent backdrop-blur-sm resize-none transition-all duration-300"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={!image || !context || loading}
                className="w-full py-4 px-8 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow-lg flex items-center justify-center gap-3 text-lg"
              >
                {loading ? (
                  <>
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Generating Caption...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-6 h-6" />
                    Generate Caption
                  </>
                )}
              </button>
            </form>

            {/* Results section */}
            {caption && !loading && (
              <div className="mt-8 p-8 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl border border-green-400/30 animate-fade-in backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  Generated Caption
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="ml-4 flex items-center gap-1 px-3 py-1 bg-green-500/80 hover:bg-green-600 text-white rounded-lg text-base transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-400 cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </h3>
                <p className="text-lg text-green-100 leading-relaxed select-all">
                  {caption}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
};

export default App;
