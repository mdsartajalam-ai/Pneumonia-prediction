import AppLayout from '@/app/components/AppLayout';
import { Card } from '@/app/components/ui/card';
import { AlertTriangle, Database, Shield, Users, Brain, FileWarning } from 'lucide-react';

export default function EthicsPage() {
  const sections = [
    {
      icon: Database,
      title: 'Dataset Bias & Limitations',
      color: 'blue',
      points: [
        'Training data sourced from publicly available chest X-ray datasets (NIH ChestX-ray14, Kaggle Pneumonia Dataset)',
        'Dataset may not represent all demographic populations equally, potentially leading to performance variations across different patient groups',
        'Limited to pneumonia detection; does not diagnose other respiratory conditions',
        'Model performance may vary with different X-ray equipment, image quality, and acquisition protocols'
      ]
    },
    {
      icon: Brain,
      title: 'Explainability Importance',
      color: 'purple',
      points: [
        'Grad-CAM heatmaps provide visual explanations but are interpretative tools, not definitive diagnostic markers',
        'Explainability helps build trust but doesn\'t guarantee correctness of predictions',
        'Medical professionals should use heatmaps as supplementary information alongside clinical judgment',
        'Continuous validation and feedback from radiologists essential for system improvement'
      ]
    },
    {
      icon: Users,
      title: 'AI as Decision Support (Not Replacement)',
      color: 'green',
      points: [
        'This system is designed to ASSIST medical professionals, not replace human expertise',
        'All AI predictions must be reviewed and validated by licensed radiologists or physicians',
        'Clinical correlation with patient symptoms, history, and other diagnostic tests is mandatory',
        'Final diagnostic decisions should always be made by qualified medical professionals',
        'AI systems can make errors; human oversight is critical for patient safety'
      ]
    },
    {
      icon: Shield,
      title: 'Privacy & Responsibility',
      color: 'orange',
      points: [
        'All patient data must be handled in compliance with HIPAA, GDPR, and local healthcare regulations',
        'Image anonymization and de-identification required before processing',
        'No patient data is stored permanently; all processing is ephemeral for research purposes',
        'Users are responsible for ensuring appropriate consent and data protection measures',
        'This system is intended for research and educational purposes, not production clinical use'
      ]
    }
  ];

  const colorClasses = {
    blue: { bg: 'from-blue-50 to-blue-100', border: 'border-blue-300', icon: 'bg-blue-100 text-blue-600' },
    purple: { bg: 'from-purple-50 to-purple-100', border: 'border-purple-300', icon: 'bg-purple-100 text-purple-600' },
    green: { bg: 'from-green-50 to-green-100', border: 'border-green-300', icon: 'bg-green-100 text-green-600' },
    orange: { bg: 'from-orange-50 to-orange-100', border: 'border-orange-300', icon: 'bg-orange-100 text-orange-600' }
  };

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Introduction */}
        <div className="bg-amber-50 border-2 border-amber-300 rounded-lg p-8">
          <div className="flex gap-4">
            <AlertTriangle className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Responsible AI: Ethics, Limitations & Medical Responsibility
              </h2>
              <p className="text-gray-700 mb-3">
                As an AI-powered medical decision support system, we are committed to transparency, 
                ethical use, and patient safety. Understanding the limitations and proper use of this 
                technology is critical for responsible deployment.
              </p>
              <p className="text-gray-700">
                This page outlines important ethical considerations, known limitations, and the proper 
                role of AI in medical decision-making.
              </p>
            </div>
          </div>
        </div>

        {/* Main Sections */}
        {sections.map((section) => {
          const Icon = section.icon;
          const colors = colorClasses[section.color as keyof typeof colorClasses];
          
          return (
            <Card key={section.title} className={`p-8 bg-gradient-to-br ${colors.bg} border-2 ${colors.border}`}>
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colors.icon}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{section.title}</h3>
                </div>
              </div>
              
              <ul className="space-y-3">
                {section.points.map((point, index) => (
                  <li key={index} className="flex gap-3">
                    <div className="w-2 h-2 bg-gray-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-700">{point}</p>
                  </li>
                ))}
              </ul>
            </Card>
          );
        })}

        {/* Known Limitations */}
        <Card className="p-8 bg-red-50 border-2 border-red-300">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-red-100 text-red-600">
              <FileWarning className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Known System Limitations</h3>
              <p className="text-gray-700">Critical limitations that users must be aware of:</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg border border-red-200">
              <p className="font-semibold text-gray-900 mb-2">Performance Limitations</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• 5.8% false positive rate</li>
                <li>• 4.5% false negative rate</li>
                <li>• Performance varies with image quality</li>
                <li>• Not validated on all X-ray equipment types</li>
              </ul>
            </div>
            
            <div className="bg-white p-4 rounded-lg border border-red-200">
              <p className="font-semibold text-gray-900 mb-2">Clinical Limitations</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Only detects pneumonia patterns</li>
                <li>• Cannot distinguish bacterial vs viral</li>
                <li>• No severity grading capability</li>
                <li>• Cannot detect early-stage infections</li>
              </ul>
            </div>
            
            <div className="bg-white p-4 rounded-lg border border-red-200">
              <p className="font-semibold text-gray-900 mb-2">Technical Limitations</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Requires high-quality frontal chest X-rays</li>
                <li>• Lateral views not supported</li>
                <li>• Requires proper positioning and exposure</li>
                <li>• No real-time processing capability</li>
              </ul>
            </div>
            
            <div className="bg-white p-4 rounded-lg border border-red-200">
              <p className="font-semibold text-gray-900 mb-2">Regulatory Status</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Not FDA approved for clinical use</li>
                <li>• Research and educational tool only</li>
                <li>• Not validated for production deployment</li>
                <li>• Requires institutional review board approval</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Best Practices */}
        <Card className="p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Best Practices for Ethical Use</h3>
          
          <div className="space-y-4">
            <div className="flex gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">Always Human-in-the-Loop</p>
                <p className="text-sm text-gray-700">
                  Ensure every AI prediction is reviewed by a qualified medical professional. Never use 
                  AI results as standalone diagnostic evidence.
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">Transparent Communication</p>
                <p className="text-sm text-gray-700">
                  Inform patients when AI tools are used in their care. Explain the role of AI as a 
                  support tool and the importance of human medical expertise.
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">Continuous Validation</p>
                <p className="text-sm text-gray-700">
                  Regularly validate AI performance against your institution's data. Monitor for bias, 
                  degradation, or unexpected behaviors.
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">Data Protection</p>
                <p className="text-sm text-gray-700">
                  Implement robust data protection measures. Anonymize patient data, ensure compliance 
                  with regulations, and maintain audit trails.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Final Note */}
        <div className="bg-gray-900 text-white rounded-lg p-8 text-center">
          <h3 className="text-xl font-semibold mb-3">Commitment to Responsible AI</h3>
          <p className="text-gray-300 max-w-3xl mx-auto">
            We believe in the potential of AI to assist healthcare professionals, but we recognize that 
            technology must be deployed responsibly. Patient safety, ethical considerations, and transparency 
            are at the core of our mission.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
