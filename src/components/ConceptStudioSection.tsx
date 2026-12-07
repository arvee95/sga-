import { useState } from 'react';
import { Image as ImageIcon, Download, Loader2, AlertCircle, SlidersHorizontal } from 'lucide-react';

type ImageSizeOption = '1K' | '2K' | '4K';
type AspectRatioOption = '4:3' | '16:9' | '1:1' | '3:4';

const PROMPT_PRESETS = [
  {
    label: '2BHK Floor Plan',
    prompt:
      'Orthographic 2D residential 2BHK floor plan CAD blueprint on dark green drafting paper with white wall lines, door swings, and clear room labels',
  },
  {
    label: 'Duplex Elevation',
    prompt:
      'Clean architectural front elevation CAD drawing of a modern G+1 Hyderabad residence with balcony railing and vertical sun louvers on warm cream paper',
  },
  {
    label: 'Living Room Layout',
    prompt:
      'Detailed interior design furniture layout CAD plan showing sectional sofa, six-seater dining table, and TV unit clearances with scale dimensions',
  },
];

const SIZE_OPTIONS: ImageSizeOption[] = ['1K', '2K', '4K'];
const RATIO_OPTIONS: AspectRatioOption[] = ['4:3', '16:9', '1:1', '3:4'];

export function ConceptStudioSection() {
  const [prompt, setPrompt] = useState(PROMPT_PRESETS[0].prompt);
  const [imageSize, setImageSize] = useState<ImageSizeOption>('1K');
  const [aspectRatio, setAspectRatio] = useState<AspectRatioOption>('4:3');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    imageUrl: string;
    imageSize: ImageSizeOption;
    aspectRatio: AspectRatioOption;
  } | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = prompt.trim();
    if (trimmed.length < 6) {
      setError('Please describe the architectural or interior concept you want to visualize.');
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const response = await fetch('/api/generate-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: trimmed, imageSize, aspectRatio }),
      });

      const data = (await response.json()) as {
        imageUrl?: string;
        imageSize?: ImageSizeOption;
        aspectRatio?: AspectRatioOption;
        error?: string;
      };

      if (!response.ok || !data.imageUrl) {
        setError(data.error || 'Unable to generate concept image right now.');
        return;
      }

      setResult({
        imageUrl: data.imageUrl,
        imageSize: data.imageSize ?? imageSize,
        aspectRatio: data.aspectRatio ?? aspectRatio,
      });
    } catch {
      setError('Network error while generating the architectural concept visual.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="concept-studio"
      className="bg-[#F7F5EF] py-11 sm:py-14 lg:py-[88px] border-b border-[#EAE5DA]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[2px] w-7 bg-[#C9A34E] shrink-0" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B1E]">
              INTERACTIVE DRAFTING CONCEPT PREVIEW
            </p>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance">
            Architectural Visual Concept Studio
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
            Explore sample architectural floor plan, elevation, or interior layout concepts in 1K,
            2K, or 4K resolution to see the types of drawings practiced during training.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Column */}
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-5 bg-white border border-[#E5E0D5] rounded-xl p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#555555] mb-2">
                  Quick Architectural Presets
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROMPT_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setPrompt(preset.prompt)}
                      className="px-3 py-1.5 text-xs font-semibold text-[#064629] bg-white hover:bg-[#EFEADD] border border-[#D8D1C2] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="concept-prompt"
                  className="block text-sm font-semibold text-[#111111]"
                >
                  Describe a Floor Plan, Elevation, or Interior Layout
                </label>
                <textarea
                  id="concept-prompt"
                  rows={4}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  maxLength={600}
                  placeholder="Describe the architectural CAD concept you would like to visualize..."
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4CDBE] rounded-md text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#064629]"
                />
              </div>

              {/* Resolution Selector: 1K / 2K / 4K */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-semibold text-[#333333] mb-2">
                    Output Resolution
                  </span>
                  <div
                    role="group"
                    aria-label="Select output image size"
                    className="grid grid-cols-3 gap-1 p-1 bg-[#EFEADD] rounded-lg"
                  >
                    {SIZE_OPTIONS.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setImageSize(sz)}
                        aria-pressed={imageSize === sz}
                        className={`py-2 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${
                          imageSize === sz
                            ? 'bg-[#064629] text-white'
                            : 'text-[#333333] hover:text-[#064629]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#333333] mb-2">
                    Sheet Aspect Ratio
                  </span>
                  <div
                    role="group"
                    aria-label="Select aspect ratio"
                    className="grid grid-cols-4 gap-1 p-1 bg-[#EFEADD] rounded-lg"
                  >
                    {RATIO_OPTIONS.map((ratio) => (
                      <button
                        key={ratio}
                        type="button"
                        onClick={() => setAspectRatio(ratio)}
                        aria-pressed={aspectRatio === ratio}
                        className={`py-2 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${
                          aspectRatio === ratio
                            ? 'bg-[#064629] text-white'
                            : 'text-[#333333] hover:text-[#064629]'
                        }`}
                      >
                        {ratio}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 text-red-900 rounded-md p-3 flex items-start gap-2.5 text-xs leading-relaxed"
                >
                  <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#064629] hover:bg-[#04321D] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Rendering {imageSize} Concept Visual...</span>
                  </>
                ) : (
                  <>
                    <SlidersHorizontal className="w-4 h-4 text-[#C9A34E]" aria-hidden="true" />
                    <span>Generate {imageSize} Concept Preview</span>
                  </>
                )}
              </button>
              <p className="mt-2.5 text-[11px] text-[#666666] leading-relaxed">
                Generated visuals are educational AI concepts for inspiration only and do not
                represent completed SGA Architect Solutions client projects.
              </p>
            </div>
          </form>

          {/* Preview Stage Column */}
          <div className="lg:col-span-7 bg-[#064629] bg-blueprint-dark rounded-xl border border-[#C9A34E]/30 overflow-hidden flex flex-col">
            <div className="px-5 py-3.5 border-b border-white/15 flex items-center justify-between gap-4 text-xs text-white/80">
              <span className="font-mono">
                CONCEPT VIEWPORT · {result ? `${result.imageSize} · ${result.aspectRatio}` : `${imageSize} · ${aspectRatio}`}
              </span>
              {result && (
                <a
                  href={result.imageUrl}
                  download={`sga-cad-concept-${result.imageSize.toLowerCase()}.png`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#C9A34E] hover:underline whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download PNG</span>
                </a>
              )}
            </div>

            <div className="flex-1 min-h-[320px] sm:min-h-[380px] flex items-center justify-center p-6">
              {loading ? (
                <div className="text-center text-white">
                  <Loader2 className="w-10 h-10 text-[#C9A34E] animate-spin mx-auto" />
                  <p className="mt-4 font-display font-semibold text-base">
                    Preparing your {imageSize} architectural concept...
                  </p>
                  <p className="mt-1 text-xs text-white/70">
                    High-resolution architectural renders may take a few seconds.
                  </p>
                </div>
              ) : result ? (
                <img
                  src={result.imageUrl}
                  alt="Generated architectural CAD concept illustration"
                  className="max-h-[440px] w-auto max-w-full rounded-lg border border-white/20 object-contain shadow-xl"
                />
              ) : (
                <div className="text-center max-w-md">
                  <div className="w-14 h-14 rounded-full bg-white/10 border border-[#C9A34E]/40 flex items-center justify-center mx-auto">
                    <ImageIcon className="w-6 h-6 text-[#C9A34E]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    Preview Architectural Concept Sheets
                  </h3>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed">
                    Choose a drafting preset or describe your own residential, commercial, or
                    interior layout, pick 1K, 2K, or 4K output size, and generate a visual
                    reference.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
