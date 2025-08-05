import React from 'react';
import '../App.css';

const blogPosts = [
  {
    title: 'Design Trends 2025',
    description: 'Exploring the latest in UI/UX design and how minimalism, neumorphism, and glassmorphism are shaping the future of digital products.',
  },
  {
    title: 'Dark Mode: UX Pros & Cons',
    description: 'A dive into user preferences, accessibility challenges, and why dark mode isn’t always a win.',
  },
  {
    title: 'Accessibility in Web Design',
    description: 'Best practices and real-world tools for creating inclusive websites that everyone can use.',
  },
];

const Blog = () => {
  return (
    <section className="blog-section" id="blog">
      <h2 className="section-title">Latest Blogs</h2>
      <div className="blog-grid">
        {blogPosts.map((post, index) => (
          <article className="blog-card" key={index}>
            <div className="blog-content">
              <h3>{post.title}</h3>
              <p>{post.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Blog;
