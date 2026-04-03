import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: any;
  author: string;
  slug: string;
}

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'blogPosts'), orderBy('publishedAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as BlogPost[];
      setPosts(postsData);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Default posts if none in DB
  const defaultPosts = [
    {
      id: '1',
      title: 'New Rent Control Laws in Mumbai 2026',
      excerpt: 'Stay updated with the latest changes in the Maharashtra Rent Control Act and how they affect you.',
      publishedAt: { seconds: Date.now() / 1000 },
      author: 'Legal Team',
      slug: 'new-rent-control-laws-2026'
    },
    {
      id: '2',
      title: 'Why Police Verification is Mandatory for Tenants',
      excerpt: 'Understanding the legal requirements and safety benefits of tenant police verification in Mumbai.',
      publishedAt: { seconds: (Date.now() - 86400000) / 1000 },
      author: 'Admin',
      slug: 'police-verification-mandatory'
    },
    {
      id: '3',
      title: 'Step-by-Step Guide to Online Rent Registration',
      excerpt: 'A comprehensive guide to registering your rent agreement online without visiting the sub-registrar office.',
      publishedAt: { seconds: (Date.now() - 172800000) / 1000 },
      author: 'Legal Team',
      slug: 'online-rent-registration-guide'
    }
  ];

  const displayPosts = posts.length > 0 ? filteredPosts : defaultPosts;

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-blue-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Legal Blog & Guides</h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Stay informed about Mumbai's rent laws, legal requirements, and property documentation tips.
          </p>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search legal guides, tips, and news..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none shadow-sm transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && posts.length === 0 ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayPosts.map((post) => (
                <article key={post.id} className="bg-white rounded-[2rem] overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all flex flex-col">
                  <div className="h-48 bg-blue-100 flex items-center justify-center">
                    <FileText size={48} className="text-blue-900 opacity-20" />
                  </div>
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="flex items-center space-x-4 text-xs text-gray-500 mb-4 font-semibold uppercase tracking-wider">
                      <span className="flex items-center"><Calendar size={14} className="mr-1" /> {format(new Date(post.publishedAt.seconds * 1000), 'MMM dd, yyyy')}</span>
                      <span className="flex items-center"><User size={14} className="mr-1" /> {post.author}</span>
                    </div>
                    <h2 className="text-xl font-bold text-blue-950 mb-4 line-clamp-2 hover:text-amber-600 transition-colors">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>
                    <Link to={`/blog/${post.slug}`} className="text-blue-900 font-bold text-sm flex items-center hover:text-amber-600 transition-colors">
                      Read Full Article <ArrowRight size={16} className="ml-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
          
          {displayPosts.length === 0 && !loading && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No articles found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

import { FileText } from 'lucide-react';
