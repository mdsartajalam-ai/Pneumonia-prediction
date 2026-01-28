import { useEffect, useRef, useState } from 'react';
import AppLayout from '../AppLayout';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Download, Printer, Share2, AlertCircle } from 'lucide-react';
import html2pdf from 'html2pdf.js';

interface ReportData {
  prediction: string;
  confidence: number;
}

export default function AIReportPage() {
  const [report, setReport] = useState<ReportData | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem('ai_report_data');
    if (stored) {
      setReport(JSON.parse(stored));
    }
  }, []);

  const downloadPDF = () => {
    if (!reportRef.current) return;

    html2pdf()
      .from(reportRef.current)
      .set({
        margin: 10,
        filename: 'AI_Chest_Xray_Report.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      })
      .save();
  };

  if (!report) {
    return (
      <AppLayout>
        <div className="max-w-5xl mx-auto p-12 text-center text-gray-600">
          No analysis data found. Please analyze an X-ray first.
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Actions Bar */}
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">AI Medical Report</h2>
          <div className="flex gap-3">
            <Button variant="outline">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" onClick={() => window.print()}>
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button onClick={downloadPDF}>
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>

        {/* REPORT CONTENT */}
        <div ref={reportRef}>
          <Card className="p-12 bg-white shadow-lg">
            <h1 className="text-3xl font-bold mb-6">
              CHEST X-RAY AI ANALYSIS REPORT
            </h1>

            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-1">Primary Finding</p>
              <p className="text-2xl font-bold">
                {report.prediction}
              </p>
            </div>

            <div className="mb-8">
              <p className="text-sm text-gray-600 mb-1">Confidence Score</p>
              <p className="text-xl font-semibold">
                {report.confidence.toFixed(2)}%
              </p>
            </div>

            <div className="bg-amber-50 border-2 border-amber-500 rounded-lg p-6">
              <div className="flex gap-4">
                <AlertCircle className="w-8 h-8 text-amber-600 flex-shrink-0" />
                <p className="text-sm text-amber-800">
                  This AI analysis is intended as a decision support tool only and
                  must be reviewed by qualified medical professionals.
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-400 mt-8 text-center">
              Report generated on {new Date().toLocaleString()}
            </p>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
