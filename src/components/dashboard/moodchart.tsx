import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { JournalEntry } from '../../types';
import { format, subDays } from 'date-fns';
import { getMoodColor } from '../../utils/helpers';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface MoodChartProps {
  entries: JournalEntry[];
}

const MoodChart: React.FC<MoodChartProps> = ({ entries }) => {
  // Prepare data for the last 7 days
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i);
    return {
      date,
      label: format(date, 'MMM dd'),
    };
  });

  const dailyMoods = last7Days.map(day => {
    const dayEntries = entries.filter(entry => 
      format(entry.createdAt, 'yyyy-MM-dd') === format(day.date, 'yyyy-MM-dd')
    );
    
    if (dayEntries.length === 0) return 50; // neutral
    
    const avgMood = dayEntries.reduce((sum, entry) => sum + entry.mood.overall, 0) / dayEntries.length;
    return Math.round(avgMood);
  });

  const lineChartData = {
    labels: last7Days.map(day => day.label),
    datasets: [
      {
        label: 'Mood Score',
        data: dailyMoods,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#3B82F6',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: '#3B82F6',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          color: '#6B7280',
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#6B7280',
        },
      },
    },
  };

  // Prepare emotion distribution data
  const emotionCounts: Record<string, number> = {};
  entries.forEach(entry => {
    const emotion = entry.mood.dominant;
    emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
  });

  const doughnutData = {
    labels: Object.keys(emotionCounts).map(emotion => 
      emotion.charAt(0).toUpperCase() + emotion.slice(1)
    ),
    datasets: [
      {
        data: Object.values(emotionCounts),
        backgroundColor: Object.keys(emotionCounts).map(emotion => getMoodColor(emotion)),
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
          color: '#6B7280',
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
      },
    },
  };

  if (entries.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Start writing journal entries to see your mood trends!</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Mood Trend (Last 7 Days)</h3>
        <div className="h-64">
          <Line data={lineChartData} options={lineChartOptions} />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Emotion Distribution</h3>
        <div className="h-64">
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
      </div>
    </div>
  );
};

export default MoodChart;