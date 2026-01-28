import { Link } from 'react-router-dom';
import { Brain, Activity, Eye, FileText, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';

export default function LandingPage() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Diagnosis',
      description: 'Advanced deep learning models analyze chest X-rays with high accuracy to detect pneumonia patterns.'
    },
    {
      icon: Eye,
      title: 'Explainable Predictions (Grad-CAM)',
      description: 'Visual heatmaps show exactly which regions influenced the AI decision, building trust in results.'
    },
    {
      icon: FileText,
      title: 'Doctor-Friendly Reports',
      description: 'Comprehensive medical reports with confidence scores and clinical observations for professionals.'
    },
    {
      icon: Activity,
      title: 'Research & Ethics Aware',
      description: 'Built with transparency, dataset awareness, and medical responsibility at the core.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-gray-900">Explainable X-Ray AI</h1>
            </div>
          </div>
          <nav className="flex items-center gap-6">
            <Link to="/how-it-works" className="text-sm text-gray-600 hover:text-gray-900">
              How It Works
            </Link>
            <Link to="/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link to="/login">
              <Button>Try Demo</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Explainable AI for Chest X-Ray Diagnosis
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              An AI-powered decision support system that detects pneumonia and visually explains 
              predictions using heatmaps.
            </p>
            <div className="flex gap-4">
              <Link to="/login">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Try Demo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/how-it-works">
                <Button size="lg" variant="outline">
                  How It Works
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1767716134786-92b647b12846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwQUklMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2ODU0Mjk4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Medical AI Technology"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-500 mb-1">Accuracy</p>
              <p className="text-3xl font-bold text-blue-600">95.4%</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Powerful Features for Medical Professionals
            </h3>
            <p className="text-lg text-gray-600">
              Combining state-of-the-art AI with explainability and transparency
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visual Demonstration */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-1">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              See How It Works
            </h3>
            <p className="text-gray-600 mb-6">
              Upload a chest X-ray, receive AI analysis with confidence scores, and view visual 
              explanations showing exactly where the model detected abnormalities.
            </p>
            <Link to="/how-it-works">
              <Button variant="outline">
                Learn More
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-8">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-sm font-medium text-gray-500 mb-2">Step 1</div>
                  <div className="font-semibold text-gray-900">Upload X-Ray</div>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-sm font-medium text-gray-500 mb-2">Step 2</div>
                  <div className="font-semibold text-gray-900">AI Analysis</div>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-sm font-medium text-gray-500 mb-2">Step 3</div>
                  <div className="font-semibold text-gray-900">View Results</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold">Explainable X-Ray AI</span>
              </div>
              <p className="text-sm text-gray-400">
                An AI-powered decision support system for chest X-ray analysis with explainability at its core.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Important Notice</h4>
              <p className="text-sm text-gray-400">
                This system is designed for research and educational purposes. All AI predictions 
                should be reviewed by qualified medical professionals.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/how-it-works" className="hover:text-white">How It Works</Link></li>
                <li><Link to="/login" className="hover:text-white">Try Demo</Link></li>
                <li><Link to="/ethics" className="hover:text-white">Ethics & Limitations</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>© 2026 Explainable X-Ray AI. Built with responsibility and transparency.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
