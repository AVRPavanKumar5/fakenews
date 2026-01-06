import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Shield, AlertTriangle, Brain, Award, Users, ChevronRight, TrendingUp, Globe, Zap } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';

const HomePage = () => {
  const facts = [
    {
      title: "88% Growth",
      description: "In fake news spread during major global events",
      icon: <TrendingUp className="h-8 w-8 text-red-500" />,
    },
    {
      title: "3.8 Billion",
      description: "Social media users potentially exposed to misinformation daily",
      icon: <Globe className="h-8 w-8 text-blue-500" />,
    },
    {
      title: "6x Faster",
      description: "Fake news spreads 6 times faster than true news on social media",
      icon: <Zap className="h-8 w-8 text-yellow-500" />,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-blue-50 to-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left animate-slide-in-left">
              <h1 className="font-display text-5xl font-bold tracking-tight text-gray-900 leading-tight mb-6">
                <span>Detect </span>
                <span className="text-red-500">Fake News</span>
                <br />
                <span>with the Power of </span>
                <span className="gradient-text">AI</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 font-light animate-fade-in" style={{ animationDelay: '0.3s' }}>
                Our advanced machine learning model helps you identify misinformation and verify the credibility of news articles with high accuracy.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                <Link
                  to="/detector"
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-all transform hover:scale-105"
                >
                  Try Our Detector
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/how-it-works"
                  className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-all transform hover:scale-105"
                >
                  Learn How It Works
                </Link>
              </div>
            </div>
            <div className="flex justify-center animate-slide-in-right">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 rounded-lg shadow-xl text-center transform hover:scale-105 transition-transform duration-300">
                <Shield className="h-24 w-24 mx-auto text-white animate-scale" />
                <h2 className="text-3xl font-display font-bold text-white mt-4">Truth Guardian</h2>
                <p className="mt-2 text-blue-100">
                  Protecting you from misinformation in the digital age
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interesting Facts Section */}
      <section className="py-16 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">The Impact of Misinformation</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto font-light">
              Understanding the scale and impact of fake news in today's digital landscape
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {facts.map((fact, index) => (
              <div 
                key={index} 
                className="fact-card animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-center justify-center mb-4">
                  {fact.icon}
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-2 text-center">{fact.title}</h3>
                <p className="text-gray-600 text-center font-light">{fact.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-4">
              <AnimatedCounter end={95} suffix="%" />
              <p className="mt-2 text-blue-100 font-light">Accuracy Rate</p>
            </div>
            <div className="p-4">
              <AnimatedCounter end={1000000} suffix="+" />
              <p className="mt-2 text-blue-100 font-light">Articles Analyzed</p>
            </div>
            <div className="p-4">
              <AnimatedCounter end={50000} suffix="+" />
              <p className="mt-2 text-blue-100 font-light">Active Users</p>
            </div>
            <div className="p-4">
              <AnimatedCounter end={10} suffix="+" />
              <p className="mt-2 text-blue-100 font-light">AI Models</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-600 mb-8 font-light leading-relaxed">
                At FakeNewsGuard, we're committed to fostering a more informed and truthful digital world. Our mission is to:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <Shield className="h-6 w-6 text-blue-600 mt-1 mr-3" />
                  <p className="text-gray-600 font-light">Empower individuals with cutting-edge AI tools to verify information accuracy</p>
                </li>
                <li className="flex items-start">
                  <Brain className="h-6 w-6 text-blue-600 mt-1 mr-3" />
                  <p className="text-gray-600 font-light">Advance the technology of misinformation detection through continuous innovation</p>
                </li>
                <li className="flex items-start">
                  <Users className="h-6 w-6 text-blue-600 mt-1 mr-3" />
                  <p className="text-gray-600 font-light">Build a community dedicated to promoting digital literacy and critical thinking</p>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">Our Vision</h2>
              <div className="bg-blue-50 p-8 rounded-lg">
                <p className="text-gray-700 mb-6 font-light leading-relaxed">
                  We envision a future where:
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <Award className="h-6 w-6 text-blue-600 mt-1 mr-3" />
                    <p className="text-gray-700 font-light">Every individual has access to reliable tools for fact-checking</p>
                  </li>
                  <li className="flex items-start">
                    <AlertTriangle className="h-6 w-6 text-blue-600 mt-1 mr-3" />
                    <p className="text-gray-700 font-light">Misinformation is quickly identified and contained before it can spread</p>
                  </li>
                  <li className="flex items-start">
                    <Globe className="h-6 w-6 text-blue-600 mt-1 mr-3" />
                    <p className="text-gray-700 font-light">Digital platforms prioritize truth and accuracy in content distribution</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="mt-4 text-lg text-gray-600 font-light max-w-3xl mx-auto">
              Get answers to common questions about our fake news detection service.
            </p>
          </div>

          <div className="max-w-3xl mx-auto divide-y divide-gray-200">
            <div className="py-6">
              <h3 className="text-lg font-medium text-gray-900">How does the fake news detector work?</h3>
              <p className="mt-3 text-gray-600 font-light">
                Our system uses advanced natural language processing and machine learning algorithms to analyze text patterns,
                writing style, source credibility, and other factors to determine the likelihood of content being fake news.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-lg font-medium text-gray-900">How accurate is the detection?</h3>
              <p className="mt-3 text-gray-600 font-light">
                Our model achieves approximately 95% accuracy on benchmark datasets. However, it's important to note that
                no AI system is perfect, and we recommend using our tool as one of several methods to verify information.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-lg font-medium text-gray-900">Can I check social media posts?</h3>
              <p className="mt-3 text-gray-600 font-light">
                Yes, you can paste text from social media posts into our detector. For best results with short posts,
                include surrounding context when possible.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-lg font-medium text-gray-900">Is my data private?</h3>
              <p className="mt-3 text-gray-600 font-light">
                We prioritize your privacy. The text you submit for analysis is processed securely and is not stored
                permanently in our databases or shared with third parties.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-bold text-gray-900">Ready to detect fake news?</h2>
          <p className="mt-4 text-lg text-gray-600 font-light max-w-2xl mx-auto">
            Try our AI-powered fake news detector and help combat misinformation online.
          </p>
          <div className="mt-8">
            <Link
              to="/detector"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transform hover:scale-105 transition-all"
            >
              Try It Now
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

