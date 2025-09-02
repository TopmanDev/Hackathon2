import { MoodAnalysis } from '../types';

const HUGGING_FACE_API_URL = 'https://api-inference.huggingface.co/models/cardiffnlp/twitter-roberta-base-sentiment-latest';

// Mapping from model labels to human-friendly emotions
const EMOTION_MAPPING: Record<string, string> = {
  'LABEL_0': 'negative',
  'LABEL_1': 'neutral', 
  'LABEL_2': 'positive',
  'negative': 'sad',
  'neutral': 'calm',
  'positive': 'happy',
};

export const analyzeSentiment = async (text: string): Promise<MoodAnalysis> => {
  try {
    // For demo purposes, we'll simulate the API call
    // In a real app, you'd need a Hugging Face API token
    
    // Simulate API response based on text analysis
    const words = text.toLowerCase();
    let positiveScore = 0;
    let negativeScore = 0;
    let neutralScore = 0;

    // Simple keyword-based sentiment analysis for demo
    const positiveWords = ['happy', 'joy', 'excited', 'great', 'amazing', 'wonderful', 'love', 'fantastic', 'brilliant', 'awesome'];
    const negativeWords = ['sad', 'angry', 'frustrated', 'terrible', 'awful', 'hate', 'horrible', 'depressed', 'worried', 'anxious'];
    
    positiveWords.forEach(word => {
      if (words.includes(word)) positiveScore += 0.3;
    });
    
    negativeWords.forEach(word => {
      if (words.includes(word)) negativeScore += 0.3;
    });
    
    // Add some randomness for more realistic demo
    positiveScore += Math.random() * 0.4;
    negativeScore += Math.random() * 0.4;
    neutralScore = Math.max(0.1, 1 - positiveScore - negativeScore);
    
    // Normalize scores
    const total = positiveScore + negativeScore + neutralScore;
    positiveScore = positiveScore / total;
    negativeScore = negativeScore / total;
    neutralScore = neutralScore / total;

    const scores = {
      happy: Math.round(positiveScore * 100),
      sad: Math.round(negativeScore * 100),
      calm: Math.round(neutralScore * 100),
    };

    // Determine dominant emotion
    let dominant = 'calm';
    let maxScore = neutralScore;
    
    if (positiveScore > maxScore) {
      dominant = 'happy';
      maxScore = positiveScore;
    }
    if (negativeScore > maxScore) {
      dominant = 'sad';
    }

    const overall = Math.round(((positiveScore * 100) + (neutralScore * 50)) / 100 * 100);

    return {
      dominant,
      scores,
      overall,
    };
  } catch (error) {
    console.error('Sentiment analysis error:', error);
    
    // Fallback analysis
    return {
      dominant: 'calm',
      scores: { happy: 33, sad: 33, calm: 34 },
      overall: 50,
    };
  }
};

// Alternative real API implementation (commented out for demo)
/*
export const analyzeSentimentWithAPI = async (text: string): Promise<MoodAnalysis> => {
  try {
    const response = await fetch(HUGGING_FACE_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer YOUR_HUGGING_FACE_TOKEN`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ inputs: text }),
    });

    const result = await response.json();
    
    // Process the API response and convert to our format
    const scores: Record<string, number> = {};
    let dominant = 'calm';
    let maxScore = 0;

    result[0].forEach((item: any) => {
      const emotion = EMOTION_MAPPING[item.label] || item.label;
      const score = Math.round(item.score * 100);
      scores[emotion] = score;
      
      if (item.score > maxScore) {
        dominant = emotion;
        maxScore = item.score;
      }
    });

    const overall = Math.round(
      (scores.happy || 0) * 0.8 + 
      (scores.calm || 0) * 0.5 + 
      (scores.sad || 0) * 0.2
    );

    return { dominant, scores, overall };
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
*/