import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase';
import { Plus, Trash2, Edit2, X, Save, FileText, Search } from 'lucide-react';
import { format } from 'date-fns';

interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  slug: string;
  author: string;
  publishedAt: any;
}

export default function BlogCMS() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPost, setCurrentPost] = useState<Partial<BlogPost> | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'blogPosts'), orderBy('publishedAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as BlogPost[];
      setPosts(data);
    });
    return unsubscribe;
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPost?.title || !currentPost?.content) return;

    const postData = {
      ...currentPost,
      slug: currentPost.slug || currentPost.title.toLowerCase().replace(/ /g, '-'),
      author: currentPost.author || 'Admin',
      publishedAt: currentPost.publishedAt || serverTimestamp(),
    };

    try {
      if (currentPost.id) {
        await updateDoc(doc(db, 'blogPosts', currentPost.id), postData);
      } else {
        await addDoc(collection(db, 'blogPosts'), postData);
      }
      setIsEditing(false);
      setCurrentPost(null);
    } catch (err) {
      console.error('Error saving post:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await deleteDoc(doc(db, 'blogPosts', id));
      } catch (err) {
        console.error('Error deleting post:', err);
      }
    }
  };

  const filteredPosts = posts.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search posts..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => {
            setCurrentPost({ title: '', content: '', excerpt: '', slug: '', author: 'Admin' });
            setIsEditing(true);
          }}
          className="flex items-center justify-center space-x-2 bg-blue-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg"
        >
          <Plus size={18} />
          <span>New Post</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <div key={post.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-bold text-blue-900 uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
                {post.author}
              </span>
              <div className="flex space-x-2">
                <button 
                  onClick={() => {
                    setCurrentPost(post);
                    setIsEditing(true);
                  }}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit2 size={16} />
                </button>
                <button 
                  onClick={() => handleDelete(post.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <h3 className="text-lg font-bold text-blue-950 mb-2 line-clamp-2">{post.title}</h3>
            <p className="text-sm text-gray-500 mb-6 line-clamp-3 flex-grow">{post.excerpt}</p>
            <div className="text-xs text-gray-400 font-medium">
              {post.publishedAt?.toDate ? format(post.publishedAt.toDate(), 'MMM dd, yyyy') : 'Just now'}
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-blue-950/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[3rem] shadow-2xl p-8 md:p-12 relative">
            <button 
              onClick={() => setIsEditing(false)}
              className="absolute top-8 right-8 text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
            <h2 className="text-3xl font-bold text-blue-950 mb-8">
              {currentPost?.id ? 'Edit Blog Post' : 'Create New Post'}
            </h2>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                    value={currentPost?.title}
                    onChange={(e) => setCurrentPost({ ...currentPost, title: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Slug</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                    value={currentPost?.slug}
                    onChange={(e) => setCurrentPost({ ...currentPost, slug: e.target.value })}
                    placeholder="auto-generated-if-empty"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Excerpt</label>
                <textarea
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                  value={currentPost?.excerpt}
                  onChange={(e) => setCurrentPost({ ...currentPost, excerpt: e.target.value })}
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Content (Markdown supported)</label>
                <textarea
                  rows={10}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none font-mono text-sm"
                  value={currentPost?.content}
                  onChange={(e) => setCurrentPost({ ...currentPost, content: e.target.value })}
                ></textarea>
              </div>
              <div className="flex justify-end space-x-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-8 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-blue-900 text-white px-10 py-3 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg flex items-center"
                >
                  <Save size={18} className="mr-2" /> Save Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
