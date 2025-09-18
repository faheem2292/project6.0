"use client";
import React from "react";

const HomePage = () => {
  const destinations = [
    {
      name: "Paris",
      imageUrl:
        "Gemini_Generated_Image_ybacstybacstybac.png",
      description:
        "Experience the romantic charm and iconic landmarks of the City of Light.",
    },
    {
      name: "Pakistan",
      imageUrl:
        "Gemini_Generated_Image_27oath27oath27oa.png",
      description:
        "Discover the serene beaches, lush rice paddies, and vibrant culture of this island paradise.",
    },
    {
      name: "New York",
      imageUrl:
        "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=500&q=80",
      description:
        "Explore the bustling streets, towering skyscrapers, and endless energy of The Big Apple.",
    },
  ];

  const blogPosts = [
    {
      title: "10 Tips for Budget Travel",
      date: "Sep 15, 2025",
      excerpt:
        "Traveling doesn't have to break the bank. Here are our top 10 tips for exploring the world on a budget.",
    },
    {
      title: "Hidden Gems in Europe",
      date: "Sep 10, 2025",
      excerpt:
        "Move beyond the typical tourist spots and discover some of Europe's best-kept secrets.",
    },
    {
      title: "Backpacking Through Asia",
      date: "Sep 5, 2025",
      excerpt:
        "A comprehensive guide to planning your backpacking adventure through the diverse landscapes of Asia.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900">
      {/* Navbar */}
      <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-teal-600">Wanderlust</h1>
          <nav className="space-x-6 hidden md:flex font-medium">
            <a href="#" className="hover:text-teal-600 transition-colors">Home</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Destinations</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Blog</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Contact</a>
          </nav>
          <button className="px-4 py-2 bg-teal-600 text-white rounded-full hover:scale-105 transition-transform shadow-md">
            Subscribe
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center text-center bg-cover bg-center">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80"
          alt="Hero Background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10">
          <h2 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-6">
            Explore the World
          </h2>
          <p className="mb-8 text-lg md:text-xl text-gray-200">
            Discover hidden gems, breathtaking views, and unforgettable journeys.
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-full hover:scale-110 transition-transform shadow-lg">
            Start Your Journey
          </button>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="container mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Top Destinations</h3>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {destinations.map((destination) => (
            <div
              key={destination.name}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 hover:shadow-xl transition-all"
            >
              <img
                src={destination.imageUrl}
                alt={destination.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h4 className="text-xl font-semibold mb-2">{destination.name}</h4>
                <p className="text-gray-600 text-sm">
                  {destination.description}
                </p>
                <button className="mt-4 px-5 py-2 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition-colors">
                  Explore
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section className="bg-gradient-to-r from-teal-50 to-blue-50 py-16">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-12">Latest Blog Posts</h3>
          <div className="grid gap-8 md:grid-cols-3">
            {blogPosts.map((post) => (
              <div
                key={post.title}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:-translate-y-2 transition-all"
              >
                <h4 className="text-xl font-semibold mb-2">{post.title}</h4>
                <p className="text-gray-500 text-sm mb-2">{post.date}</p>
                <p className="text-gray-700 text-sm">
                  {post.excerpt}
                </p>
                <button className="mt-4 px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-full hover:opacity-90 transition-opacity">
                  Read More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 text-center py-8 mt-8">
        <p>© 2025 Wanderlust Blog.</p>
      </footer>
    </div>
  );
};

export default HomePage;
