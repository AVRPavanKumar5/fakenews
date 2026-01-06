import React, { useState } from 'react';
import { Star, Send, MessageSquare, ThumbsUp } from 'lucide-react';

const FeedbackPage = () => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to your backend
    console.log({ rating, feedback, email });
    setSubmitted(true);
  };

  const handleStarClick = (value: number) => {
    setRating(value);
  };

  const handleStarHover = (value: number) => {
    setHoveredRating(value);
  };

  const handleStarLeave = () => {
    setHoveredRating(0);
  };

  // Sample testimonials
  const testimonials = [
    {
      id: 1,
      name: "Michael Johnson",
      role: "Journalist",
      content: "FakeNewsGuard has become an essential tool in my daily workflow. It helps me quickly assess the credibility of sources before I even begin researching a story.",
      rating: 5,
      date: "March 15, 2023"
    },
    {
      id: 2,
      name: "Sarah Williams",
      role: "Educator",
      content: "I use this with my students to teach them critical thinking skills about online content. The clear results and explanations make it perfect for classroom discussions.",
      rating: 5,
      date: "January 8, 2023"
    },
    {
      id: 3,
      name: "David Chen",
      role: "Regular User",
      content: "In a world full of misinformation, this tool has helped me stay better informed. I appreciate how it explains why it flags certain content as potentially fake.",
      rating: 4,
      date: "April 22, 2023"
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">User Feedback</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We value your opinion! Let us know how we're doing and how we can improve FakeNewsGuard.
          </p>
        </div>
      </section>

      {/* Feedback Form */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
              <ThumbsUp className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You for Your Feedback!</h2>
              <p className="text-gray-600 mb-6">
                We appreciate you taking the time to share your thoughts with us. Your feedback helps us improve FakeNewsGuard for everyone.
              </p>
              <button 
                onClick={() => {
                  setSubmitted(false);
                  setRating(0);
                  setFeedback('');
                  setEmail('');
                }}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
              >
                Submit Another Response
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Share Your Experience</h2>
                
                <form onSubmit={handleSubmit}>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      How would you rate your experience with FakeNewsGuard?
                    </label>
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => handleStarClick(star)}
                          onMouseEnter={() => handleStarHover(star)}
                          onMouseLeave={handleStarLeave}
                          className="p-1 focus:outline-none"
                        >
                          <Star
                            className={`h-8 w-8 ${
                              (hoveredRating || rating) >= star
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="ml-2 text-sm text-gray-600">
                        {rating > 0 ? `${rating} out of 5 stars` : 'Select a rating'}
                      </span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label htmlFor="feedback" className="block text-sm font-medium text-gray-700 mb-2">
                      Your Feedback
                    </label>
                    <textarea
                      id="feedback"
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Tell us about your experience with FakeNewsGuard..."
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                    ></textarea>
                  </div>

                  <div className="mb-6">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email (optional)
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <p className="mt-1 text-sm text-gray-500">
                      We'll only use this to follow up on your feedback if needed.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={rating === 0}
                    className={`w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                      rating === 0 ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Submit Feedback
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">What Our Users Say</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              Read testimonials from people who use FakeNewsGuard to stay informed.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <MessageSquare className="h-5 w-5 text-blue-500 mr-2" />
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                  <p className="text-xs text-gray-400">{testimonial.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">User Satisfaction</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-4xl font-bold text-blue-600">4.8/5</p>
              <p className="mt-2 text-gray-600">Average Rating</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-4xl font-bold text-blue-600">98%</p>
              <p className="mt-2 text-gray-600">Would Recommend</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-4xl font-bold text-blue-600">15,000+</p>
              <p className="mt-2 text-gray-600">User Reviews</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-4xl font-bold text-blue-600">92%</p>
              <p className="mt-2 text-gray-600">Satisfied Users</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeedbackPage;