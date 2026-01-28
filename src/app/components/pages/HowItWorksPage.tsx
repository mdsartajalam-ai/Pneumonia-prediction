import { Link } from 'react-router-dom';
import { Brain, Upload, Cpu, Eye, LineChart, FileText, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';

export default function HowItWorksPage() {
  const steps = [
    {
      number: 1,
      icon: Upload,
      title: 'Upload Chest X-Ray',
      description: 'Upload a chest X-ray image in standard medical imaging formats (JPEG, PNG, DICOM).',
      details: 'The system accepts high-resolution chest X-rays and automatically preprocesses them for optimal AI analysis.'
    },
    {
      number: 2,
      icon: Cpu,
      title: 'AI Model Analysis',
      description: 'Our deep learning CNN model processes the X-ray through multiple neural network layers.',
      details: 'Using transfer learning with pre-trained architectures, the model analyzes patterns and features indicative of pneumonia.'
    },
    {
      number: 3,
      icon: LineChart,
      title: 'Pneumonia Prediction + Confidence',
      description: 'The AI generates a prediction (Normal/Pneumonia) with a confidence percentage.',
      details: 'Confidence scores help medical professionals understand how certain the AI is about its prediction.'
    },
    {
      number: 4,
      icon: Eye,
      title: 'Heatmap-Based Explanation',
      description: 'Grad-CAM technology generates visual heatmaps showing which regions influenced the decision.',
      details: 'Color-coded overlays highlight the specific areas of the X-ray that contributed to the AI\'s diagnosis.'
    },
    {
      number: 5,
      icon: FileText,
      title: 'AI-Generated Medical Report',
      description: 'A comprehensive medical report is generated with observations and disclaimers.',
      details: 'The report includes patient info, scan details, AI findings, and clear medical disclaimers for professional review.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-gray-900">Explainable X-Ray AI</h1>
            </div>
          </Link>
          <nav className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <Link to="/login">
              <Button>Try Demo</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-50 to-teal-50 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600">
            A transparent, step-by-step process from X-ray upload to explainable AI diagnosis
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="space-y-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div key={step.number} className={`flex gap-8 items-center ${!isEven ? 'flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {step.number}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-lg text-gray-700 mb-3">{step.description}</p>
                  <p className="text-gray-600">{step.details}</p>
                </div>
                
                <Card className={`w-64 h-64 flex items-center justify-center bg-gradient-to-br ${
                  isEven ? 'from-blue-100 to-blue-50' : 'from-teal-100 to-teal-50'
                }`}>
                  <Icon className="w-24 h-24 text-blue-600" />
                </Card>
              </div>
            );
          })}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Built with State-of-the-Art Technology
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Deep Learning Models</h4>
              <p className="text-sm text-gray-600 mb-4">
                Convolutional Neural Networks (CNN) with transfer learning from pre-trained architectures like VGG16, ResNet, and DenseNet.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">CNN</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">Transfer Learning</span>
              </div>
            </Card>
            
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Explainable AI</h4>
              <p className="text-sm text-gray-600 mb-4">
                Gradient-weighted Class Activation Mapping (Grad-CAM) visualizes which regions of the X-ray influenced the model's decision.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs font-medium">Grad-CAM</span>
                <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs font-medium">XAI</span>
              </div>
            </Card>
            
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Medical Integration</h4>
              <p className="text-sm text-gray-600 mb-4">
                Designed for seamless integration into clinical workflows with DICOM support and HL7 FHIR compatibility.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">DICOM</span>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">FHIR</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h3 className="text-3xl font-bold text-gray-900 mb-4">
          Ready to Experience Explainable AI?
        </h3>
        <p className="text-lg text-gray-600 mb-8">
          Try our demo to see how AI can assist in chest X-ray diagnosis with full transparency.
        </p>
        <Link to="/login">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            Launch Demo
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-400">
            © 2026 Explainable X-Ray AI. For research and educational purposes.
          </p>
        </div>
      </footer>
    </div>
  );
}
