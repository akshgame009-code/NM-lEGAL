import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { Calendar, User, ArrowLeft, FileText } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { format } from 'date-fns';

interface BlogPost {
  id: string;
  title: string;
  content: string;
  publishedAt: any;
  author: string;
  slug: string;
}

export default function BlogPostDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      const q = query(collection(db, 'blogPosts'), where('slug', '==', slug));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        setPost({ id: doc.id, ...doc.data() } as BlogPost);
      }
      setLoading(false);
    };
    fetchPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-blue-950 mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-blue-900 font-bold hover:underline flex items-center">
          <ArrowLeft size={18} className="mr-2" /> Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center text-blue-900 font-bold mb-8 hover:text-amber-600 transition-colors">
          <ArrowLeft size={18} className="mr-2" /> Back to Blog
        </Link>
        
        <article className="bg-white p-8 md:p-16 rounded-[3rem] shadow-xl border border-gray-100">
          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-8 font-semibold uppercase tracking-wider">
            <span className="flex items-center"><Calendar size={16} className="mr-2" /> {format(new Date(post.publishedAt.seconds * 1000), 'MMM dd, yyyy')}</span>
            <span className="flex items-center"><User size={16} className="mr-2" /> {post.author}</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-12 leading-tight">
            {post.title}
          </h1>
          
          <div className="prose prose-lg prose-blue max-w-none text-gray-700 leading-relaxed">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </article>
      </div>
    </div>
  );
}
