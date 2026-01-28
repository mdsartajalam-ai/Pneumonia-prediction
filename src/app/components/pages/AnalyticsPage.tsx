import AppLayout from '@/app/components/AppLayout';
import { Card } from '@/app/components/ui/card';
import { BarChart3, TrendingUp, Activity, Target } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function AnalyticsPage() {
  const performanceData = [
    { metric: 'Accuracy', value: 95.4 },
    { metric: 'Precision', value: 91.8 },
    { metric: 'Recall', value: 89.5 },
    { metric: 'F1-Score', value: 90.6 },
  ];

  const timelineData = [
    { month: 'Jul', accuracy: 89.2 },
    { month: 'Aug', accuracy: 90.5 },
    { month: 'Sep', accuracy: 91.8 },
    { month: 'Oct', accuracy: 92.4 },
    { month: 'Nov', accuracy: 93.1 },
    { month: 'Dec', accuracy: 93.7 },
    { month: 'Jan', accuracy: 95.4 },
  ];

  const predictionDistribution = [
    { name: 'Normal', value: 76.6, color: '#10B981' },
    { name: 'Pneumonia', value: 23.4, color: '#EF4444' },
  ];

  const modelComparison = [
    { model: 'VGG16', accuracy: 88.5, time: 2.3 },
    { model: 'ResNet-50', accuracy: 95.4, time: 1.8 },
    { model: 'DenseNet', accuracy: 92.7, time: 2.1 },
    { model: 'Inception', accuracy: 90.3, time: 1.9 },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Performance Metrics */}
        <div className="grid md:grid-cols-4 gap-6">
          {performanceData.map((item) => {
            const icons = {
              'Accuracy': Target,
              'Precision': TrendingUp,
              'Recall': Activity,
              'F1-Score': BarChart3
            };
            const Icon = icons[item.metric as keyof typeof icons];
            
            return (
              <Card key={item.metric} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-8 h-8 text-blue-600" />
                  <span className="text-3xl font-bold text-gray-900">{item.value}%</span>
                </div>
                <p className="text-sm font-medium text-gray-600">{item.metric}</p>
                <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${item.value}%` }}
                  ></div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Charts Row 1 */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Performance Over Time */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Model Accuracy Over Time</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" domain={[85, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="accuracy" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', r: 5 }}
                  name="Accuracy (%)"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Prediction Distribution */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Prediction Distribution</h3>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={predictionDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {predictionDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span className="text-sm text-gray-600">Normal: 76.6%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <span className="text-sm text-gray-600">Pneumonia: 23.4%</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Model Comparison */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Model Architecture Comparison</h3>
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <p className="text-sm text-gray-600 mb-4">Accuracy Comparison</p>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={modelComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="model" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" domain={[85, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                  />
                  <Bar dataKey="accuracy" fill="#3B82F6" radius={[8, 8, 0, 0]} name="Accuracy (%)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-4">Inference Time Comparison</p>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={modelComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="model" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                  />
                  <Bar dataKey="time" fill="#14B8A6" radius={[8, 8, 0, 0]} name="Time (s)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        {/* Performance Insights */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <h4 className="font-semibold text-gray-900 mb-2">Best Performing Model</h4>
            <p className="text-2xl font-bold text-blue-600 mb-2">ResNet-50</p>
            <p className="text-sm text-gray-600">
              Achieves 94.2% accuracy with fastest inference time of 1.8s
            </p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <h4 className="font-semibold text-gray-900 mb-2">Total Predictions</h4>
            <p className="text-2xl font-bold text-green-600 mb-2">2,847</p>
            <p className="text-sm text-gray-600">
              Scans analyzed since deployment with 94.2% accuracy
            </p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <h4 className="font-semibold text-gray-900 mb-2">False Positive Rate</h4>
            <p className="text-2xl font-bold text-purple-600 mb-2">5.8%</p>
            <p className="text-sm text-gray-600">
              Lower than industry average, ensuring reliable predictions
            </p>
          </Card>
        </div>

        {/* Confusion Matrix */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Confusion Matrix (Validation Set)</h3>
          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div></div>
              <div className="font-semibold text-gray-600">Predicted Normal</div>
              <div className="font-semibold text-gray-600">Predicted Pneumonia</div>
              
              <div className="font-semibold text-gray-600">Actual Normal</div>
              <div className="bg-green-100 border-2 border-green-500 p-6 rounded-lg">
                <p className="text-3xl font-bold text-green-600">1,456</p>
                <p className="text-xs text-gray-600 mt-1">True Negative</p>
              </div>
              <div className="bg-red-50 border-2 border-red-200 p-6 rounded-lg">
                <p className="text-3xl font-bold text-red-600">87</p>
                <p className="text-xs text-gray-600 mt-1">False Positive</p>
              </div>
              
              <div className="font-semibold text-gray-600">Actual Pneumonia</div>
              <div className="bg-red-50 border-2 border-red-200 p-6 rounded-lg">
                <p className="text-3xl font-bold text-red-600">68</p>
                <p className="text-xs text-gray-600 mt-1">False Negative</p>
              </div>
              <div className="bg-green-100 border-2 border-green-500 p-6 rounded-lg">
                <p className="text-3xl font-bold text-green-600">542</p>
                <p className="text-xs text-gray-600 mt-1">True Positive</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
