import React, { useState } from 'react';
import { Link as LinkIcon, CheckCircle, XCircle } from 'lucide-react';

interface Result {
  isFake: boolean;
  confidence: number; // Confidence is a percentage between 50 and 90
  text_length: number;
  message: string;
  roberta_prob: number; // Raw RoBERTa fake probability
  nb_prob: number; // Raw NB fake probability
  disagreement: boolean; // Model disagreement flag
}

const DetectorPage = () => {
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<null | Result>(null);
  const [error, setError] = useState<string | null>(null);

  const validateInput = (input: string) => {
    if (!input.trim()) {
      return 'Please enter a URL to analyze.';
    }
    try {
      new URL(input);
      return null;
    } catch {
      return 'Please enter a valid URL (e.g., https://example.com).';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateInput(inputText);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsAnalyzing(true);
    setResult(null);
    setError(null);

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/predict';
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input_type: 'url',
          input_text: inputText,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        if (response.status === 400) {
          throw new Error(errorData.error || `HTTP error! Status: ${response.status}`);
        }
        if (response.status === 500) {
          throw new Error('Server error: Unable to process the request. Please try again later.');
        }
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      if (data.error) throw new Error(data.error);
      if (!data || typeof data.label !== 'string' || typeof data.confidence !== 'number' || 
          typeof data.text_length !== 'number' || typeof data.roberta_prob !== 'number' || 
          typeof data.nb_prob !== 'number' || typeof data.disagreement !== 'boolean') {
        throw new Error('Invalid API response format');
      }

      setResult({
        isFake: data.label === 'Fake',
        confidence: data.confidence,
        text_length: data.text_length,
        message: data.message,
        roberta_prob: data.roberta_prob,
        nb_prob: data.nb_prob,
        disagreement: data.disagreement,
      });
    } catch (error) {
      console.error("API error:", (error as Error).message || error);
      let errorMessage = (error as Error).message || 'Failed to analyze the content. Please check your input and try again.';
      setError(errorMessage);
      setResult(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Format confidence to exactly 2 decimal places
  const formatConfidence = (confidence: number) => {
    return confidence.toFixed(2);
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Fake News Detector</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Analyze news articles by entering their URLs for credibility using our AI-powered detection system with dynamic model weighting.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label htmlFor="url-input" className="block text-sm font-medium text-gray-700 mb-2">
                    Enter the URL of the news article to analyze:
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-md shadow-sm">
                    <LinkIcon className="h-5 w-5 text-gray-400 ml-3" />
                    <input
                      type="url"
                      id="url-input"
                      className="flex-1 px-3 py-2 border-0 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-md"
                      placeholder="https://example.com/news-article"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                    />
                  </div>
                </div>

                {error && (
                  <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-lg">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isAnalyzing || validateInput(inputText) !== null}
                  className={`w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${(isAnalyzing || validateInput(inputText) !== null) ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isAnalyzing ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing...
                    </>
                  ) : (
                    'Analyze'
                  )}
                </button>
              </form>

              {result && (
                <div className={`mt-8 p-6 rounded-lg ${result.isFake ? 'bg-red-50' : 'bg-green-50'}`}>
                  <div className="flex items-center mb-4">
                    {result.isFake ? (
                      <XCircle className="h-8 w-8 text-red-500 mr-3" />
                    ) : (
                      <CheckCircle className="h-8 w-8 text-green-500 mr-3" />
                    )}
                    <h3 className={`text-xl font-bold ${result.isFake ? 'text-red-700' : 'text-green-700'}`}>
                      {result.isFake ? 'Likely Fake News' : 'Likely Reliable Content'}
                    </h3>
                  </div>

                  <div className="mb-4">
                    <p className="text-gray-700 mb-2">
                      Confidence: {formatConfidence(result.confidence)}% (Text Length: {result.text_length} words)
                    </p>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className={`h-2.5 rounded-full ${result.isFake ? 'bg-red-600' : 'bg-green-600'}`}
                        style={{ width: `${Math.min(result.confidence, 90)}%` }}
                      ></div>
                    </div>
                  </div>

                  <p className={`text-sm ${result.isFake ? 'text-red-600' : 'text-green-600'}`}>
                    {result.isFake
                      ? 'Our system has detected patterns commonly associated with fake news or misleading content.'
                      : 'Our system has not detected significant patterns associated with fake news.'}
                  </p>

                  <div className="mt-4 p-4 bg-white rounded border border-gray-200">
                    <h4 className="font-medium text-gray-900 mb-2">Analysis Details</h4>
                    <p className="text-sm text-gray-600 mb-2">{result.message}</p>
                    <p className="text-sm text-gray-600 mb-2">
                      {result.isFake
                        ? 'This content shows characteristics of unreliable or misleading articles. Verify with trusted sources.'
                        : 'This content appears consistent with reliable reporting. Always use critical thinking.'}
                    </p>
                    <p className="text-sm text-gray-500 italic">
                      Note: This AI-based analysis should be one of several methods to evaluate content credibility.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DetectorPage;