import { useRef, useState } from 'react';
import AppLayout from '../AppLayout';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Upload, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const BACKEND_URL = 'http://127.0.0.1:8000';

export default function UploadPredictionPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [uploaded, setUploaded] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const [prediction, setPrediction] = useState<string>('');
  const [confidence, setConfidence] = useState<number>(0);
  const [heatmapUrl, setHeatmapUrl] = useState<string>('');

  // =========================
  // FILE UPLOAD HANDLER
  // =========================
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setUploaded(true);
      setAnalyzed(false);
      setHeatmapUrl('');

      // ORIGINAL IMAGE (FOR EXPLAINABILITY PAGE)
      const originalPreviewUrl = URL.createObjectURL(selectedFile);
      localStorage.setItem('ai_original_xray', originalPreviewUrl);
    }
  };

  // =========================
  // ANALYZE HANDLER (LOGIC FIX ONLY)
  // =========================
  const handleAnalyze = async () => {
    if (!file) return;
    setAnalyzing(true);

    try {
      // ---------- PREDICT ----------
      const predictFormData = new FormData();
      predictFormData.append('file', file);

      const predictRes = await fetch(`${BACKEND_URL}/predict`, {
        method: 'POST',
        body: predictFormData,
      });

      if (!predictRes.ok) throw new Error('Predict API failed');

      const predictData = await predictRes.json();
      setPrediction(predictData.prediction);
      setConfidence(predictData.confidence);

      localStorage.setItem(
        'ai_report_data',
        JSON.stringify({
          prediction: predictData.prediction,
          confidence: predictData.confidence,
        })
      );

      // ---------- EXPLAIN ----------
      const explainFormData = new FormData();
      explainFormData.append('file', file);

      const explainRes = await fetch(`${BACKEND_URL}/explain`, {
        method: 'POST',
        body: explainFormData,
      });

      if (explainRes.ok) {
        const explainData = await explainRes.json();
        if (explainData.heatmap_path) {
          // 🔥 CACHE-BUSTING FIX (MOST IMPORTANT)
          const freshHeatmapUrl = `${BACKEND_URL}/${explainData.heatmap_path}?t=${Date.now()}`;

          setHeatmapUrl(freshHeatmapUrl);
          localStorage.setItem('ai_heatmap_xray', freshHeatmapUrl);
        }
      }

      setAnalyzed(true);
    } catch (err) {
      console.error('Analysis failed:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Upload Section */}
        <Card className="p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Upload Chest X-Ray</h2>

          {!uploaded ? (
            <div
              className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-500 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Drop your X-ray image here, or click to browse
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                Supported formats: JPEG, PNG (Max size: 10MB)
              </p>
              <Button type="button">Select File</Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{file?.name}</p>
                  <p className="text-xs text-gray-500">
                    {(file!.size / (1024 * 1024)).toFixed(2)} MB • Uploaded successfully
                  </p>
                </div>
              </div>

              <Button
                type="button"
                className="w-full"
                size="lg"
                onClick={handleAnalyze}
                disabled={analyzing}
              >
                {analyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing...
                  </>
                ) : analyzed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" /> Analysis Complete
                  </>
                ) : (
                  'Analyze X-Ray'
                )}
              </Button>
            </div>
          )}
        </Card>

        {/* Prediction Results */}
        {analyzed && (
          <Card className="p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Prediction Results</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div
                className={`rounded-lg p-6 border-2 ${
                  prediction === 'PNEUMONIA'
                    ? 'bg-red-50 border-red-200'
                    : 'bg-green-50 border-green-200'
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <AlertCircle
                    className={`w-8 h-8 ${prediction === 'PNEUMONIA' ? 'text-red-600' : 'text-green-600'}`}
                  />
                  <div>
                    <p className="text-sm text-gray-600">AI Prediction</p>
                    <p className="text-2xl font-bold">{prediction}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Confidence Score</span>
                    <span className="font-semibold text-gray-900">{confidence.toFixed(2)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-blue-600 h-3 rounded-full"
                      style={{ width: `${confidence}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Explainability (Grad-CAM)</h3>
                <div className="rounded-lg overflow-hidden border">
                  {heatmapUrl ? (
                    <ImageWithFallback
                      src={heatmapUrl}
                      alt="Grad-CAM Heatmap"
                      className="w-full h-80 object-contain"
                    />
                  ) : (
                    <div className="h-80 flex items-center justify-center text-sm text-gray-500">
                      Heatmap not available for this image
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Highlighted regions indicate areas influencing the AI decision.
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}
