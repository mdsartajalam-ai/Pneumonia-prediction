import AppLayout from '@/app/components/AppLayout';
import { Card } from '@/app/components/ui/card';
import { Activity, FileText, Clock, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const summaryCards = [
    {
      title: 'Total Scans Analyzed',
      value: '2,847',
      icon: FileText,
      change: '+12% from last month',
      color: 'blue'
    },
    {
      title: 'Model Accuracy',
      value: '95.4%',
      icon: Activity,
      change: 'Validation dataset',
      color: 'green'
    },
    {
      title: 'Average Inference Time',
      value: '1.8s',
      icon: Clock,
      change: 'Per X-ray scan',
      color: 'purple'
    },
    {
      title: 'Pneumonia Detection Rate',
      value: '23.4%',
      icon: TrendingUp,
      change: 'Of total scans',
      color: 'orange'
    }
  ];

  const recentAnalyses = [
    { id: 'XR-2847', date: '2026-01-16 10:32', prediction: 'Normal', confidence: '96.8%', status: 'Completed' },
    { id: 'XR-2846', date: '2026-01-16 09:15', prediction: 'Pneumonia', confidence: '89.2%', status: 'Completed' },
    { id: 'XR-2845', date: '2026-01-15 16:47', prediction: 'Normal', confidence: '94.5%', status: 'Completed' },
    { id: 'XR-2844', date: '2026-01-15 14:23', prediction: 'Pneumonia', confidence: '91.7%', status: 'Completed' },
    { id: 'XR-2843', date: '2026-01-15 11:08', prediction: 'Normal', confidence: '97.3%', status: 'Completed' },
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Summary Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {summaryCards.map((card) => {
            const Icon = card.icon;
            const colorClasses = {
              blue: 'bg-blue-100 text-blue-600',
              green: 'bg-green-100 text-green-600',
              purple: 'bg-purple-100 text-purple-600',
              orange: 'bg-orange-100 text-orange-600'
            };
            
            return (
              <Card key={card.title} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[card.color as keyof typeof colorClasses]}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">{card.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-2">{card.value}</p>
                  <p className="text-xs text-gray-500">{card.change}</p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Recent Analysis Table */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Recent Analysis History</h3>
            <p className="text-sm text-gray-500">Latest chest X-ray scans processed by the AI system</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Scan ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date & Time</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Prediction</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Confidence</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentAnalyses.map((analysis) => (
                  <tr key={analysis.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <span className="font-mono text-sm text-gray-900">{analysis.id}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-600">{analysis.date}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                        analysis.prediction === 'Normal' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {analysis.prediction}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm font-medium text-gray-900">{analysis.confidence}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                        {analysis.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Start New Analysis</h3>
            <p className="text-sm text-gray-600 mb-4">
              Upload a new chest X-ray for AI-powered pneumonia detection
            </p>
            <a href="/upload" className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700">
              Upload X-Ray →
            </a>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">View Model Performance</h3>
            <p className="text-sm text-gray-600 mb-4">
              Explore detailed analytics and model performance metrics
            </p>
            <a href="/analytics" className="inline-flex items-center text-sm font-medium text-teal-600 hover:text-teal-700">
              View Analytics →
            </a>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
