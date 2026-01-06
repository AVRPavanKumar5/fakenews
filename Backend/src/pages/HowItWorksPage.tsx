import React from 'react';
import { ArrowRight, Bot, FileText, BarChart, FilePieChart, ShieldCheck, Zap } from 'lucide-react';

const HowItWorksPage = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">How It Works</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Learn how our advanced AI technology detects fake news and misinformation with high accuracy.
          </p>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Our Detection Process</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              FakeNewsGuard uses a multi-layered approach to analyze content and determine its credibility.
            </p>
          </div>

          <div className="relative">
            {/* Process Steps */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200"></div>
            
            <div className="space-y-12">
              {[
                {
                  icon: <FileText className="h-8 w-8 text-blue-600" />,
                  title: "Text Analysis",
                  description: "Our system examines the linguistic patterns, writing style, and sentiment of the content to identify potential signs of misinformation.",
                  position: "left"
                },
                {
                  icon: <Bot className="h-8 w-8 text-blue-600" />,
                  title: "AI Processing",
                  description: "Advanced natural language processing models trained on thousands of verified and fake news samples evaluate the content.",
                  position: "right"
                },
                {
                  icon: <BarChart className="h-8 w-8 text-blue-600" />,
                  title: "Pattern Recognition",
                  description: "The system identifies patterns commonly associated with fake news, such as sensationalist language, excessive punctuation, or factual inconsistencies.",
                  position: "left"
                },
                {
                  icon: <FilePieChart className="h-8 w-8 text-blue-600" />,
                  title: "Statistical Analysis",
                  description: "We compare key metrics of the content against our database of known reliable and unreliable sources.",
                  position: "right"
                },
                {
                  icon: <ShieldCheck className="h-8 w-8 text-blue-600" />,
                  title: "Credibility Score",
                  description: "The system generates a credibility score based on all analyzed factors and provides an assessment of whether the content is likely to be fake news.",
                  position: "left"
                }
              ].map((step, index) => (
                <div key={index} className="relative flex items-center">
                  <div className={`md:w-1/2 ${step.position === 'right' ? 'md:ml-auto' : ''}`}>
                    <div className={`flex ${step.position === 'right' ? 'md:flex-row-reverse' : ''}`}>
                      <div className="hidden md:flex flex-shrink-0 items-center justify-center w-12 h-12 mx-4 rounded-full bg-blue-100 border-4 border-white z-10">
                        <span className="text-blue-600 font-bold">{index + 1}</span>
                      </div>
                      <div className={`bg-white p-6 rounded-lg shadow-md ${step.position === 'right' ? 'text-right' : ''}`}>
                        <div className={`md:hidden w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4 ${step.position === 'right' ? 'ml-auto' : ''}`}>
                          <span className="text-blue-600 font-bold">{index + 1}</span>
                        </div>
                        <div className={`flex items-center mb-4 ${step.position === 'right' ? 'justify-end' : ''}`}>
                          {step.icon}
                          <h3 className={`text-xl font-semibold text-gray-900 ${step.position === 'right' ? 'mr-3' : 'ml-3'}`}>{step.title}</h3>
                        </div>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Our Technology</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              FakeNewsGuard is powered by state-of-the-art AI and machine learning technologies.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="p-3 bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Bot className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Natural Language Processing</h3>
              <p className="text-gray-600">
                Our system uses advanced NLP to understand the semantic meaning and context of content, analyzing how information is presented.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="p-3 bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Machine Learning Models</h3>
              <p className="text-gray-600">
                We employ sophisticated machine learning algorithms trained on diverse datasets of reliable and unreliable news sources.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="p-3 bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <BarChart className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Continuous Learning</h3>
              <p className="text-gray-600">
                Our system continuously improves through feedback loops and new data, ensuring it stays effective as misinformation tactics evolve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Accuracy Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Accuracy & Limitations</h2>
              <p className="text-gray-600 mb-4">
                While our system achieves approximately 95% accuracy on benchmark datasets, we believe in transparency about its capabilities and limitations:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <ArrowRight className="h-5 w-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-600">Our system works best on news articles and longer-form content where there's sufficient text to analyze.</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="h-5 w-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-600">Short social media posts may have lower accuracy rates due to limited context.</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="h-5 w-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-600">The system is currently optimized for English-language content.</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="h-5 w-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-600">Satire can sometimes be misclassified due to its intentionally misleading nature.</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="h-5 w-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-600">We recommend using our tool as one of several methods to verify information.</span>
                </li>
              </ul>
            </div>
            <div>
              <div className="bg-blue-50 p-8 rounded-lg">
                <div className="flex justify-center mb-6">
                  <div className="relative w-48 h-48">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-3xl font-bold text-blue-600">95%</div>
                    </div>
                    <svg viewBox="0 0 36 36" className="w-full h-full">
                      <path
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="3"
                      />
                      <path
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth="3"
                        strokeDasharray="95, 100"
                      />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-center">Overall Accuracy</h3>
                <p className="text-gray-600 text-center mt-2">
                  Based on benchmark testing against verified datasets
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to try it yourself?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Experience the power of our AI-driven fake news detection technology.
          </p>
          <a
            href="/detector"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50"
          >
            Try the Detector
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default HowItWorksPage;