import AppLayout from '@/app/components/AppLayout';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Sparkles, Target, Smartphone, Hospital, Globe, Zap, Shield, Users } from 'lucide-react';

export default function FutureScopePage() {
  const features = [
    {
      icon: Target,
      title: 'Multi-Disease Detection',
      status: 'In Development',
      timeline: 'Q2 2026',
      description: 'Expand AI capabilities to detect multiple respiratory conditions including COVID-19, tuberculosis, lung cancer, and pleural effusion from chest X-rays.',
      highlights: [
        'Multi-class classification model',
        'Simultaneous detection of 14+ pathologies',
        'Confidence scores for each condition',
        'Enhanced explainability for complex cases'
      ]
    },
    {
      icon: Smartphone,
      title: 'Mobile App Integration',
      status: 'Planned',
      timeline: 'Q3 2026',
      description: 'Native iOS and Android applications for on-the-go X-ray analysis, enabling field healthcare workers and remote consultations.',
      highlights: [
        'Offline analysis capability',
        'Camera-based X-ray image capture',
        'Secure cloud sync',
        'Push notifications for results'
      ]
    },
    {
      icon: Hospital,
      title: 'Hospital System Integration',
      status: 'Research Phase',
      timeline: 'Q4 2026',
      description: 'Seamless integration with existing hospital PACS and EHR systems for streamlined clinical workflows.',
      highlights: [
        'DICOM integration',
        'HL7 FHIR compatibility',
        'Bidirectional EHR sync',
        'Automated reporting to hospital systems'
      ]
    },
    {
      icon: Zap,
      title: 'TB & COVID X-Ray Analysis',
      status: 'Planned',
      timeline: 'Q3 2026',
      description: 'Specialized models for tuberculosis and COVID-19 detection with enhanced sensitivity for public health applications.',
      highlights: [
        'TB-specific pattern recognition',
        'COVID-19 severity grading',
        'Follow-up progression tracking',
        'WHO guideline alignment'
      ]
    },
    {
      icon: Globe,
      title: 'Multi-Language Support',
      status: 'Planned',
      timeline: 'Q4 2026',
      description: 'Internationalization of the platform with support for multiple languages to serve global healthcare communities.',
      highlights: [
        'Support for 15+ languages',
        'Localized medical terminology',
        'Cultural adaptations',
        'Regional compliance considerations'
      ]
    },
    {
      icon: Shield,
      title: 'Federated Learning',
      status: 'Research Phase',
      timeline: '2027',
      description: 'Privacy-preserving collaborative learning allowing institutions to improve the model without sharing patient data.',
      highlights: [
        'Decentralized model training',
        'Enhanced privacy protection',
        'Cross-institution collaboration',
        'Improved model generalization'
      ]
    },
    {
      icon: Users,
      title: 'Clinical Trial Platform',
      status: 'Planned',
      timeline: 'Q4 2026',
      description: 'Tools for conducting AI-assisted clinical studies and validation trials with comprehensive tracking and reporting.',
      highlights: [
        'Study design templates',
        'Real-time monitoring',
        'Statistical analysis tools',
        'Regulatory compliance tracking'
      ]
    },
    {
      icon: Sparkles,
      title: '3D Chest CT Integration',
      status: 'Future Vision',
      timeline: '2027+',
      description: 'Extend capabilities to 3D volumetric analysis of chest CT scans for more comprehensive diagnostic support.',
      highlights: [
        '3D visualization',
        'Cross-sectional analysis',
        'Volume measurements',
        'Nodule detection and tracking'
      ]
    }
  ];

  const statusColors = {
    'In Development': 'bg-blue-100 text-blue-700 border-blue-300',
    'Planned': 'bg-purple-100 text-purple-700 border-purple-300',
    'Research Phase': 'bg-orange-100 text-orange-700 border-orange-300',
    'Future Vision': 'bg-gray-100 text-gray-700 border-gray-300'
  };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Introduction */}
        <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-lg p-8 border border-blue-200">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Future Development Roadmap
              </h2>
              <p className="text-gray-700 mb-4">
                Our vision for Explainable X-Ray AI extends far beyond pneumonia detection. We're committed 
                to continuous innovation, expanding capabilities, and improving accessibility while maintaining 
                our commitment to transparency and medical responsibility.
              </p>
              <p className="text-gray-700">
                Below is our development roadmap for upcoming features and enhancements. Timelines are 
                approximate and subject to change based on research findings and regulatory requirements.
              </p>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            
            return (
              <Card key={feature.title} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                    </div>
                    <div className="flex gap-2 mb-3">
                      <Badge className={`text-xs ${statusColors[feature.status as keyof typeof statusColors]}`}>
                        {feature.status}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {feature.timeline}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-gray-700 mb-4">{feature.description}</p>
                
                <div className="bg-gray-50 rounded-lg p-4 mt-4">
                  <p className="text-xs font-semibold text-gray-600 mb-2">Key Highlights:</p>
                  <ul className="space-y-1">
                    {feature.highlights.map((highlight, index) => (
                      <li key={index} className="text-xs text-gray-600 flex gap-2">
                        <span className="text-blue-600">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Timeline Visualization */}
        <Card className="p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Development Timeline</h3>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  Q2
                </div>
                <div className="w-1 h-full bg-blue-200 mt-2"></div>
              </div>
              <div className="flex-1 pb-8">
                <p className="font-semibold text-gray-900 mb-1">Q2 2026</p>
                <p className="text-sm text-gray-600">Multi-Disease Detection launch</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  Q3
                </div>
                <div className="w-1 h-full bg-purple-200 mt-2"></div>
              </div>
              <div className="flex-1 pb-8">
                <p className="font-semibold text-gray-900 mb-1">Q3 2026</p>
                <p className="text-sm text-gray-600">Mobile App + TB/COVID Analysis</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                  Q4
                </div>
                <div className="w-1 h-full bg-teal-200 mt-2"></div>
              </div>
              <div className="flex-1 pb-8">
                <p className="font-semibold text-gray-900 mb-1">Q4 2026</p>
                <p className="text-sm text-gray-600">Hospital Integration + Multi-Language Support</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center text-white font-bold">
                  27+
                </div>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 mb-1">2027 & Beyond</p>
                <p className="text-sm text-gray-600">Federated Learning + 3D CT Analysis</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Research Partnerships */}
        <Card className="p-8 bg-gradient-to-br from-gray-50 to-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Research & Partnership Opportunities</h3>
          <p className="text-gray-700 mb-6">
            We're actively seeking collaborations with healthcare institutions, research organizations, 
            and medical professionals to advance AI in medical imaging.
          </p>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <p className="font-semibold text-gray-900 mb-2">Academic Research</p>
              <p className="text-sm text-gray-600">
                Collaborate on studies, validation trials, and peer-reviewed publications
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <p className="font-semibold text-gray-900 mb-2">Clinical Validation</p>
              <p className="text-sm text-gray-600">
                Partner for real-world testing and performance validation in clinical settings
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <p className="font-semibold text-gray-900 mb-2">Data Contribution</p>
              <p className="text-sm text-gray-600">
                Help improve models through federated learning and diverse dataset access
              </p>
            </div>
          </div>
        </Card>

        {/* Call to Action */}
        <div className="bg-blue-600 text-white rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Join Our Mission</h3>
          <p className="text-blue-100 max-w-2xl mx-auto mb-6">
            Be part of the future of explainable AI in healthcare. Whether you're a researcher, 
            clinician, or institution, we welcome your collaboration and feedback.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Contact Research Team
            </button>
            <button className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors">
              Request Demo Access
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
