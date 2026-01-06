import React from 'react';
import { Shield, Users, Award, Lightbulb, Target, Workflow } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About FakeNewsGuard</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We're on a mission to combat misinformation and empower people with tools to identify fake news in the digital age.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                FakeNewsGuard was founded in 2022 by a team of AI researchers, journalists, and data scientists who were concerned about the rapid spread of misinformation online and its impact on society.
              </p>
              <p className="text-gray-600 mb-4">
                After witnessing how fake news could influence public opinion, elections, and even public health during the COVID-19 pandemic, our founders decided to leverage advanced AI technology to create accessible tools that anyone could use to verify information.
              </p>
              <p className="text-gray-600">
                Today, FakeNewsGuard is used by thousands of individuals, educators, and journalists worldwide who rely on our technology to help separate fact from fiction in an increasingly complex information landscape.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="bg-blue-50 p-8 rounded-lg">
                <Shield className="h-24 w-24 mx-auto text-blue-600" />
                <h3 className="text-xl font-semibold text-center mt-4">Truth Guardian</h3>
                <p className="text-gray-600 text-center mt-2">
                  Our AI-powered system that analyzes and detects potential misinformation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Our Core Values</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do at FakeNewsGuard.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="p-3 bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Accuracy</h3>
              <p className="text-gray-600">
                We're committed to providing the most accurate analysis possible, continuously improving our models with new data and feedback.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="p-3 bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Lightbulb className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Transparency</h3>
              <p className="text-gray-600">
                We believe in being open about how our technology works, its limitations, and the factors that influence our detection results.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="p-3 bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Accessibility</h3>
              <p className="text-gray-600">
                We're dedicated to making our tools accessible to everyone, regardless of technical expertise or background.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Our Team</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              Meet the experts behind FakeNewsGuard's innovative technology.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                name: "Dr. Sarah Chen",
                role: "Chief AI Scientist",
                image: "https://images.pexels.com/photos/5876695/pexels-photo-5876695.jpeg?auto=compress&cs=tinysrgb&w=300"
              },
              {
                name: "Michael Rodriguez",
                role: "Head of Product",
                image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300"
              },
              {
                name: "Dr. James Wilson",
                role: "Data Science Director",
                image: "https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg?auto=compress&cs=tinysrgb&w=300"
              },
              {
                name: "Aisha Patel",
                role: "Research Lead",
                image: "https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=300"
              }
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Partners Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Our Partners</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              We collaborate with leading organizations committed to fighting misinformation.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['University Research Alliance', 'Global Fact Check Network', 'Digital Media Coalition', 'Information Integrity Institute'].map((partner, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-center justify-center h-24">
                <p className="text-gray-700 font-medium text-center">{partner}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;