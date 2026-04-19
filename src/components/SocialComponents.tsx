/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Search, 
  Bell, 
  Mail, 
  User, 
  MoreHorizontal, 
  Menu, 
  X, 
  Heart, 
  MessageCircle, 
  Repeat2, 
  Share, 
  Image as ImageIcon, 
  Smile, 
  Calendar,
  Compass,
  Users,
  TrendingUp,
  Hash,
  Plus,
  Shield,
  Flag,
  Trash2,
  CheckCircle,
  AlertTriangle,
  AtSign,
  UserPlus,
  MessageSquare,
  Send,
  Link,
  Copy,
  Check,
  Facebook,
  Twitter,
  Linkedin,
  Settings,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { Post, Community, User as UserType, Notification, Conversation, SocialComment } from '../types';
import logoAsset from '../assets/logo.svg';
import avatarPlaceholder from '../assets/avatar-placeholder.svg';
import { MOCK_USERS, MOCK_COMMENTS, CURRENT_USER } from '../constants';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
}

function SidebarItem({ icon: Icon, label, active }: SidebarItemProps) {
  return (
    <button 
      className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-[6px] transition-all duration-200 group ${active ? 'bg-slate-100 text-blue-600' : 'hover:bg-slate-50 text-slate-500'}`}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
    >
      <Icon className={`w-5 h-5 ${active ? 'text-blue-600' : 'group-hover:text-slate-900'}`} aria-hidden="true" />
      <span className={`text-[0.9rem] font-medium ${active ? 'text-blue-600' : 'group-hover:text-slate-900'}`}>{label}</span>
    </button>
  );
}

export function Navbar({ onMenuClick, isOpen }: { onMenuClick: () => void, isOpen?: boolean }) {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-50 px-6 flex items-center justify-between lg:hidden shadow-sm" aria-label="Mobile Navigation Bar">
      <div className="flex items-center gap-2">
        <img src={logoAsset} alt="GoGo Logo" className="w-8 h-8" referrerPolicy="no-referrer" />
        <span className="text-blue-600 font-extrabold text-xl tracking-tighter">GoGo</span>
      </div>
      <button 
        onClick={onMenuClick} 
        className="p-2 hover:bg-slate-50 rounded-[6px]" 
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
      >
        <Menu className="w-6 h-6 text-slate-600" aria-hidden="true" />
      </button>
    </nav>
  );
}

export function Sidebar({ 
  user, 
  communities, 
  active, 
  className, 
  onCreateCommunity, 
  onNavigate,
  onCommunitySelect 
}: { 
  user: UserType, 
  communities: Community[], 
  active?: string, 
  className?: string, 
  onCreateCommunity?: () => void, 
  onNavigate?: (view: string) => void,
  onCommunitySelect?: (community: Community) => void
}) {
  return (
    <aside className={`sticky top-0 h-screen flex flex-col gap-6 bg-white border-r border-slate-200 ${className}`} aria-label="Main Navigation Sidebar">
      <div className="flex items-center gap-3 px-3 mb-2 cursor-pointer" onClick={() => onNavigate?.('feed')} tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onNavigate?.('feed')} role="button" aria-label="Go to Home Feed">
        <img src={logoAsset} alt="GoGo Logo" className="w-9 h-9" referrerPolicy="no-referrer" />
        <span className="text-blue-600 font-extrabold text-2xl tracking-tighter">GoGo</span>
      </div>

      <div className="flex flex-col gap-1" role="navigation" aria-label="Primary navigation items">
        <div onClick={() => onNavigate?.('feed')}>
          <SidebarItem icon={Home} label="Feed" active={active === 'feed'} aria-current={active === 'feed' ? 'page' : undefined} />
        </div>
        <div onClick={() => onNavigate?.('explore')}>
          <SidebarItem icon={Compass} label="Explore" active={active === 'explore'} aria-current={active === 'explore' ? 'page' : undefined} />
        </div>
        <div onClick={() => onNavigate?.('notifications')}>
          <SidebarItem icon={Bell} label="Notifications" active={active === 'notifications'} aria-current={active === 'notifications' ? 'page' : undefined} />
        </div>
        <div onClick={() => onNavigate?.('messages')}>
          <SidebarItem icon={Mail} label="Messages" active={active === 'messages'} aria-current={active === 'messages' ? 'page' : undefined} />
        </div>
        <div onClick={() => onNavigate?.('profile')}>
          <SidebarItem icon={User} label="Profile" active={active === 'profile'} aria-current={active === 'profile' ? 'page' : undefined} />
        </div>
        <div onClick={() => onNavigate?.('moderator')} aria-label="Moderator Dashboard">
          <SidebarItem icon={Shield} label="Moderator" active={active === 'moderator'} aria-current={active === 'moderator' ? 'page' : undefined} />
        </div>
      </div>

      <nav className="mt-4" aria-label="Your Communities">
        <div className="flex items-center justify-between px-3 mb-3">
          <h2 className="text-[0.75rem] font-bold text-slate-500 uppercase tracking-widest">My Communities</h2>
          <button 
            onClick={onCreateCommunity}
            className="p-1 hover:bg-slate-100 rounded-[4px] text-blue-600 transition-colors"
            aria-label="Create a new community"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <div className="flex flex-col gap-1">
          {communities.slice(0, 5).map(community => (
            <button 
              key={community.id} 
              onClick={() => onCommunitySelect?.(community)}
              className={`flex items-center gap-3 w-full py-2 px-3 rounded-[6px] hover:bg-slate-50 transition-all group ${active === `community-${community.id}` ? 'bg-slate-100' : ''}`}
              aria-label={`Visit ${community.name} community`}
            >
              <span className={`text-lg transition-all shrink-0 ${active === `community-${community.id}` ? 'grayscale-0' : 'grayscale group-hover:grayscale-0'}`} aria-hidden="true">{community.icon}</span>
              <span className={`text-[0.9rem] font-medium truncate ${active === `community-${community.id}` ? 'text-blue-600' : 'text-slate-500 group-hover:text-slate-900'}`}>#{community.slug}</span>
            </button>
          ))}
        </div>
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center gap-3 px-3 pb-6">
        <img src={user.avatar || avatarPlaceholder} referrerPolicy="no-referrer" className="w-[40px] h-[40px] rounded-[4px] object-cover bg-slate-200" alt={user.name} />
        <div className="flex-1 overflow-hidden">
          <p className="font-semibold truncate text-[0.95rem] text-slate-900 leading-tight">{user.name}</p>
          <p className="text-[0.8rem] text-slate-500 truncate">@{user.username}</p>
        </div>
        <button className="p-1.5 hover:bg-slate-100 rounded-[4px]" aria-label="User settings and logout">
          <MoreHorizontal className="w-5 h-5 text-slate-400" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}

export function PostComposer({ user }: { user: UserType }) {
  const [content, setContent] = useState('');
  
  return (
    <div className="bg-white rounded-[8px] p-5 border border-slate-200 mb-5">
      <div className="flex gap-4">
        <img src={user.avatar} referrerPolicy="no-referrer" className="w-[40px] h-[40px] rounded-[4px] object-cover bg-slate-200" alt={user.name} />
        <div className="flex-1">
          <textarea 
            placeholder="Share an update or question..."
            aria-label="Write a new post"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full resize-none border-none focus:ring-2 focus:ring-blue-100 text-[1rem] placeholder:text-slate-400 min-h-[80px] rounded-[4px]"
          />
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="flex gap-1">
              <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-[4px] transition-colors" aria-label="Add image to post">
                <ImageIcon className="w-5 h-5" aria-hidden="true" />
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-[4px] transition-colors" aria-label="Add emoji to post">
                <Smile className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <button 
              disabled={!content.trim()}
              className="px-5 py-2 bg-blue-600 text-white rounded-[6px] text-[0.9rem] font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-all shadow-sm"
              aria-label="Submit your new post"
            >
              New Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PostCard({ post, onLike, onReport }: { post: Post, onLike?: (id: string) => void, onReport?: (id: string) => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [localComments, setLocalComments] = useState<SocialComment[]>(MOCK_COMMENTS.filter(c => c.postId === post.id));

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    const comment: SocialComment = {
      id: `cm-${Date.now()}`,
      postId: post.id,
      authorId: CURRENT_USER.id,
      authorName: CURRENT_USER.name,
      authorAvatar: CURRENT_USER.avatar,
      content: newComment,
      createdAt: 'Just now'
    };
    setLocalComments([comment, ...localComments]);
    setNewComment('');
  };

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-slate-200 rounded-[8px] overflow-hidden group mb-5"
        role="article"
        aria-labelledby={`post-title-${post.id}`}
      >
        <div className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <img src={post.authorAvatar || avatarPlaceholder} referrerPolicy="no-referrer" className="w-[40px] h-[40px] rounded-[4px] object-cover bg-slate-200" alt={`Profile of ${post.authorName}`} />
            <div className="flex-col flex">
              <h4 className="font-bold text-[0.95rem] text-slate-900 group-hover:text-blue-600 transition-colors cursor-pointer" tabIndex={0} role="link" aria-label={`View ${post.authorName}'s profile`}>{post.authorName}</h4>
              <span className="text-slate-500 text-[0.8rem]">in #{post.communityName?.toLowerCase().replace(' ', '_')} • <time dateTime={post.createdAt}>{post.createdAt}</time></span>
            </div>
            <div className="ml-auto relative">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-1.5 hover:bg-slate-100 rounded-[4px] transition-colors ${isMenuOpen ? 'bg-slate-100' : ''}`}
                aria-label="Post actions menu"
                aria-expanded={isMenuOpen}
                aria-haspopup="true"
                id={`post-menu-trigger-${post.id}`}
              >
                <MoreHorizontal className="w-5 h-5 text-slate-400" aria-hidden="true" />
              </button>
              
              <AnimatePresence>
                {isMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsMenuOpen(false)} aria-hidden="true" />
                    <motion.div 
                      role="menu"
                      aria-labelledby={`post-menu-trigger-${post.id}`}
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 10 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-[6px] border border-slate-200 shadow-lg z-20 py-1"
                    >
                      <button 
                        role="menuitem"
                        onClick={() => {
                          onReport?.(post.id);
                          setIsMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-left text-[0.85rem] text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Flag className="w-4 h-4" aria-hidden="true" />
                        Report Post
                      </button>
                      <button 
                        role="menuitem"
                        className="w-full flex items-center gap-2 px-4 py-2 text-left text-[0.85rem] text-slate-600 hover:bg-slate-50 transition-colors"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                        Mute User
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <h3 id={`post-title-${post.id}`} className="text-[1.1rem] font-bold text-slate-900 leading-snug">
              {(post.content.length > 60) ? post.content.substring(0, 60) + '...' : post.content}
            </h3>
            <p className="text-slate-500 text-[0.95rem] leading-relaxed whitespace-pre-wrap">{post.content}</p>
          </div>
          
          {post.image && (
            <div className="rounded-[4px] overflow-hidden mt-4 border border-slate-100">
              <img src={post.image} referrerPolicy="no-referrer" className="w-full h-auto object-cover max-h-[400px]" alt={`Image accompanying post by ${post.authorName}`} />
            </div>
          )}

          {/* Detailed Metrics Section */}
          <div className="mt-5 grid grid-cols-4 bg-slate-50/50 rounded-[4px] border border-slate-100 divide-x divide-slate-100 overflow-hidden" aria-label="Post performance metrics">
            <div className="p-3 flex flex-col items-center justify-center gap-0.5">
               <span className="text-[0.6rem] font-bold text-slate-400 uppercase tracking-wider">Reactions</span>
               <span className="text-[1rem] font-extrabold text-slate-900">{post.likes.toLocaleString()}</span>
            </div>
            <div className="p-3 flex flex-col items-center justify-center gap-0.5">
               <span className="text-[0.6rem] font-bold text-slate-400 uppercase tracking-wider">Comments</span>
               <span className="text-[1rem] font-extrabold text-slate-900">{post.comments.toLocaleString()}</span>
            </div>
            <div className="p-3 flex flex-col items-center justify-center gap-0.5">
               <span className="text-[0.6rem] font-bold text-slate-400 uppercase tracking-wider">Shares</span>
               <span className="text-[1rem] font-extrabold text-slate-900">{post.shares.toLocaleString()}</span>
            </div>
            <div className="p-3 flex flex-col items-center justify-center gap-0.5">
               <span className="text-[0.6rem] font-bold text-slate-400 uppercase tracking-wider">Score</span>
               <span className="text-[1rem] font-extrabold text-blue-600">{(post.likes * 2 + post.comments * 3 + post.shares * 5).toLocaleString()}</span>
            </div>
          </div>

          <div className="flex items-center gap-6 mt-4 pt-4 border-t border-slate-200">
            <button 
              onClick={() => onLike?.(post.id)}
              className={`flex items-center gap-1.5 transition-colors ${post.isLiked ? 'text-blue-600' : 'text-slate-500 hover:text-blue-600'}`}
              aria-label={post.isLiked ? `Remove upvote from post. Currently has ${post.likes} upvotes` : `Upvote post. Currently has ${post.likes} upvotes`}
              aria-pressed={post.isLiked}
            >
              <span className={`text-lg transition-transform ${post.isLiked ? 'scale-125 text-blue-600' : 'text-slate-400'}`} aria-hidden="true">▲</span>
              <span className="text-[0.85rem] font-semibold" aria-hidden="true">{post.likes.toLocaleString()} Upvotes</span>
            </button>
            <button 
              onClick={() => setIsCommentsOpen(!isCommentsOpen)}
              className={`flex items-center gap-1.5 transition-colors ${isCommentsOpen ? 'text-blue-600' : 'text-slate-500 hover:text-blue-600'}`}
              aria-label={`${isCommentsOpen ? 'Hide' : 'Show'} ${post.comments} comments on this post`}
              aria-expanded={isCommentsOpen}
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span className="text-[0.85rem] font-semibold" aria-hidden="true">{post.comments} Comments</span>
            </button>
            <button 
              onClick={() => setIsShareModalOpen(true)}
              className="flex items-center gap-1.5 text-slate-500 hover:text-blue-600 transition-colors" 
              aria-label="Open sharing options for this post"
            >
              <Share className="w-4 h-4" aria-hidden="true" />
              <span className="text-[0.85rem] font-semibold" aria-hidden="true">Share</span>
            </button>
          </div>

          <AnimatePresence>
            {isCommentsOpen && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <div className="flex gap-3 mb-6">
                    <img src={CURRENT_USER.avatar} referrerPolicy="no-referrer" className="w-[32px] h-[32px] rounded-[4px] object-cover bg-slate-200" alt={CURRENT_USER.name} />
                    <div className="flex-1 flex flex-col gap-2">
                      <textarea 
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Write a comment..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-[8px] p-3 text-sm focus:outline-none focus:border-blue-500 transition-all resize-none min-h-[80px]"
                        aria-label="Add a comment"
                      />
                      <div className="flex justify-end">
                        <button 
                          disabled={!newComment.trim()}
                          onClick={handleAddComment}
                          className="px-4 py-2 bg-blue-600 text-white rounded-[6px] text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-all"
                        >
                          Post Comment
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {localComments.map(comment => (
                      <div key={comment.id} className="flex gap-3">
                        <img src={comment.authorAvatar} referrerPolicy="no-referrer" className="w-[32px] h-[32px] rounded-[4px] object-cover bg-slate-200" alt={comment.authorName} />
                        <div className="flex-1 bg-slate-50 rounded-[8px] p-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[0.85rem] font-bold text-slate-900">{comment.authorName}</span>
                            <span className="text-[0.7rem] font-medium text-slate-400 uppercase tracking-tighter">{comment.createdAt}</span>
                          </div>
                          <p className="text-[0.85rem] text-slate-600 leading-relaxed">{comment.content}</p>
                        </div>
                      </div>
                    ))}
                    {localComments.length === 0 && (
                      <p className="text-center text-sm text-slate-400 py-4 italic font-serif">No comments yet. Be the first to share your thoughts!</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      <ShareModal 
        isOpen={isShareModalOpen} 
        onClose={() => setIsShareModalOpen(false)} 
        postUrl={`https://gogo.com/post/${post.id}`}
        postTitle={post.content.substring(0, 50)}
      />
    </>
  );
}

export function ShareModal({ isOpen, onClose, postUrl, postTitle }: { isOpen: boolean, onClose: () => void, postUrl: string, postTitle: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(postUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    { name: 'Twitter', icon: Twitter, color: 'text-[#1DA1F2]', bg: 'bg-[#1DA1F2]/10' },
    { name: 'Facebook', icon: Facebook, color: 'text-[#1877F2]', bg: 'bg-[#1877F2]/10' },
    { name: 'LinkedIn', icon: Linkedin, color: 'text-[#0A66C2]', bg: 'bg-[#0A66C2]/10' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="share-modal-title">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-sm bg-white rounded-[16px] shadow-2xl overflow-hidden border border-slate-200"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 id="share-modal-title" className="text-xl font-extrabold text-slate-900">Share post</h3>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors" aria-label="Close sharing modal">
                  <X className="w-5 h-5 text-slate-500" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4 justify-between" role="group" aria-label="Social sharing options">
                  {shareOptions.map((option) => (
                    <button 
                      key={option.name}
                      className="flex flex-col items-center gap-2 group"
                      aria-label={`Share on ${option.name}`}
                    >
                      <div className={`w-12 h-12 ${option.bg} rounded-[12px] flex items-center justify-center transition-transform group-hover:scale-110`} aria-hidden="true">
                        <option.icon className={`w-6 h-6 ${option.color}`} />
                      </div>
                      <span className="text-xs font-bold text-slate-600">{option.name}</span>
                    </button>
                  ))}
                  <button className="flex flex-col items-center gap-2 group" aria-label="Repost this content to your feed">
                    <div className="w-12 h-12 bg-slate-100 rounded-[12px] flex items-center justify-center transition-transform group-hover:scale-110" aria-hidden="true">
                      <Repeat2 className="w-6 h-6 text-slate-600" />
                    </div>
                    <span className="text-xs font-bold text-slate-600">Repost</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <label htmlFor="post-url-input" className="text-[0.7rem] font-bold text-slate-400 uppercase tracking-widest px-1">Post Link</label>
                  <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-[12px] border border-slate-200">
                    <input 
                      id="post-url-input"
                      readOnly
                      value={postUrl}
                      className="flex-1 px-3 py-1.5 text-sm text-slate-500 truncate font-mono bg-transparent border-none focus:ring-0"
                    />
                    <button 
                      onClick={handleCopy}
                      className={`px-4 py-2 rounded-[10px] text-xs font-bold transition-all flex items-center gap-2 ${copied ? 'bg-green-600 text-white shadow-md shadow-green-100' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-100'}`}
                      aria-live="polite"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <p className="text-center text-xs text-slate-400 font-medium italic">
                  "Spread the word and grow your local GoGo community!"
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}


export function CreateCommunityModal({ isOpen, onClose, onCreate }: { isOpen: boolean, onClose: () => void, onCreate: (community: Omit<Community, 'id' | 'memberCount'>) => void }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('🌟');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    // Auto-generate slug from name
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
    
    onCreate({
      name,
      description,
      icon,
      slug
    });
    
    setName('');
    setDescription('');
    setIcon('🌟');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-[12px] shadow-2xl z-[110] overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 id="modal-title" className="text-xl font-extrabold text-slate-900">Create Community</h2>
                <button 
                  onClick={onClose} 
                  className="p-2 hover:bg-slate-100 rounded-[6px] text-slate-400"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-[0.75rem] font-bold text-slate-500 uppercase tracking-widest">Community Name</label>
                  <input 
                    autoFocus
                    required
                    type="text" 
                    placeholder="e.g. Pixel Artists"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-[8px] focus:outline-none focus:border-blue-500 transition-all font-medium"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[0.75rem] font-bold text-slate-500 uppercase tracking-widest">Icon (Emoji)</label>
                  <div className="flex gap-2">
                    {['🌟', '🎮', '💡', '🎨', '🚀', '🌱'].map(emoji => (
                      <button 
                        key={emoji}
                        type="button"
                        onClick={() => setIcon(emoji)}
                        className={`w-10 h-10 flex items-center justify-center rounded-[8px] border-2 transition-all text-xl ${icon === emoji ? 'border-blue-500 bg-blue-50' : 'border-transparent bg-slate-100 hover:bg-slate-200'}`}
                        aria-label={`Select ${emoji} icon`}
                        aria-pressed={icon === emoji}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[0.75rem] font-bold text-slate-500 uppercase tracking-widest">Description</label>
                  <textarea 
                    placeholder="What is this community about?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-[8px] focus:outline-none focus:border-blue-500 transition-all font-medium min-h-[100px] resize-none"
                  />
                </div>

                <div className="mt-2 flex gap-3">
                  <button 
                    type="button" 
                    onClick={onClose}
                    className="flex-1 py-3 border border-slate-200 text-slate-600 rounded-[8px] font-bold hover:bg-slate-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-3 bg-blue-600 text-white rounded-[8px] font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-200 active:scale-95"
                  >
                    Create
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function RightSidebar({ communities }: { communities: Community[] }) {
  return (
    <aside className="sticky top-0 h-screen w-80 p-6 flex flex-col gap-8 bg-white border-l border-slate-200 hidden xl:flex" aria-label="Trending and Suggested">
      <section>
        <h2 className="text-[0.75rem] font-bold text-slate-500 uppercase tracking-widest mb-4">Top Communities</h2>
        <div className="flex flex-col gap-4">
          {communities.slice(0, 4).map(community => (
            <button key={community.id} className="flex items-center gap-3 group text-left w-full" aria-label={`View ${community.name} community`}>
              <div className="w-[32px] h-[32px] bg-slate-100 rounded-[4px] flex items-center justify-center text-lg shrink-0 group-hover:bg-slate-200 transition-colors">
                {community.icon}
              </div>
              <div className="min-w-0">
                <h5 className="font-bold text-[0.9rem] text-slate-900 truncate group-hover:text-blue-600 transition-all">{community.name}</h5>
                <span className="text-[0.75rem] text-slate-500">{community.memberCount.toLocaleString()} members</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-slate-100 rounded-[8px] p-5">
        <h3 className="text-[0.75rem] font-bold text-slate-900 uppercase tracking-widest mb-4">Trending Topics</h3>
        <div className="flex flex-col gap-4">
          {[
            { tag: 'Web3Development', posts: '2.4k posts today' },
            { tag: 'RemoteWork', posts: '1.8k posts today' },
            { tag: 'TypeScript5.0', posts: '940 posts today' }
          ].map(trend => (
            <button key={trend.tag} className="flex flex-col text-left group w-full" aria-label={`Trending topic: #${trend.tag}, ${trend.posts}`}>
              <span className="text-[0.85rem] font-bold text-blue-600 transition-colors">#{trend.tag}</span>
              <span className="text-[0.75rem] text-slate-500">{trend.posts}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="mt-8 text-[11px] text-slate-400 font-medium flex flex-wrap gap-x-4 gap-y-1">
        <span>© 2026 GoGo INC.</span>
      </div>
    </aside>
  );
}

export function ExplorePage({ 
  communities, 
  onUserSelect,
  onCommunitySelect 
}: { 
  communities: Community[], 
  onUserSelect?: (user: UserType) => void,
  onCommunitySelect?: (community: Community) => void
}) {
  const [exploreQuery, setExploreQuery] = useState('');
  const [userResults, setUserResults] = useState<UserType[]>([]);

  const handleExploreSearch = (query: string) => {
    setExploreQuery(query);
    if (!query.trim()) {
      setUserResults([]);
      return;
    }
    // We import MOCK_USERS if needed or pass them, but here we can filter from MOCK_USERS if we export it
    // For now, let's assume we want to search communities too or just users
    // I'll filter users based on query
    // Since this is a specialized component, maybe it should just search everything.
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="flex flex-col gap-8">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Explore GoGo</h2>
          <p className="text-slate-500 font-serif italic">Discover new communities and trending conversations.</p>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" aria-hidden="true" />
          <input 
            type="text" 
            placeholder="Search for topics, communities, or people..." 
            aria-label="Search GoGo"
            value={exploreQuery}
            onChange={(e) => {
              const val = e.target.value;
              setExploreQuery(val);
              if (val.trim().length > 0) {
                const results = MOCK_USERS.filter(u => 
                  u.name.toLowerCase().includes(val.toLowerCase()) || 
                  u.username.toLowerCase().includes(val.toLowerCase())
                );
                setUserResults(results);
              } else {
                setUserResults([]);
              }
            }}
            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-[12px] text-lg text-slate-700 focus:outline-none focus:border-blue-500 transition-all shadow-sm"
          />
          
          <AnimatePresence>
            {userResults.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-[12px] shadow-2xl overflow-hidden z-20 max-h-[400px] overflow-y-auto"
              >
                <div className="p-2 border-b border-slate-100 bg-slate-50">
                  <span className="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest px-2">User matches</span>
                </div>
                {userResults.map(user => (
                  <button
                    key={user.id}
                    onClick={() => {
                      onUserSelect?.(user);
                      setExploreQuery('');
                      setUserResults([]);
                    }}
                    className="w-full p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 text-left"
                  >
                    <img src={user.avatar} referrerPolicy="no-referrer" className="w-12 h-12 rounded-[10px] border border-slate-100 object-cover" alt="" />
                    <div className="min-w-0">
                      <p className="font-extrabold text-slate-900 text-[1rem] truncate">{user.name}</p>
                      <p className="text-sm font-medium text-slate-500 truncate">@{user.username}</p>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[0.75rem] font-bold text-slate-500 uppercase tracking-widest">Trending Communities</h3>
            <button className="text-blue-600 text-[0.85rem] font-bold hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {communities.map(community => (
              <div 
                key={community.id} 
                className="bg-white p-5 rounded-[12px] border border-slate-200 hover:border-blue-200 hover:shadow-md transition-all group cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`View ${community.name} community. ${community.memberCount.toLocaleString()} members.`}
                onClick={() => onCommunitySelect?.(community)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onCommunitySelect?.(community)}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-slate-100 rounded-[8px] flex items-center justify-center text-3xl group-hover:bg-blue-50 transition-colors" aria-hidden="true">
                    {community.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">#{community.slug}</h4>
                    <p className="text-sm font-bold text-slate-900 mb-1">{community.name}</p>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">{community.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[0.7rem] font-bold text-slate-400 uppercase tracking-tighter">{community.memberCount.toLocaleString()} Members</span>
                      <button 
                        className="px-4 py-1.5 bg-slate-100 text-slate-600 rounded-[4px] text-xs font-bold hover:bg-blue-600 hover:text-white transition-all"
                        aria-label={`Join ${community.name} community`}
                      >Join</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 rounded-[12px] p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-extrabold mb-2">Create your own community</h3>
            <p className="text-slate-400 text-sm mb-6 max-w-sm">Share your passion with like-minded people. It only takes a minute to get started.</p>
            <button className="px-6 py-3 bg-blue-600 rounded-[6px] font-bold text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/40">
              Start a Community
            </button>
          </div>
          <div className="absolute right-[-20px] top-[-20px] w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
          <div className="absolute right-20 bottom-[-40px] w-48 h-48 bg-indigo-600/20 rounded-full blur-2xl" />
        </div>
      </div>
    </div>
  );
}

export function ModeratorDashboard({ posts, onApprove, onDelete }: { posts: Post[], onApprove: (id: string) => void, onDelete: (id: string) => void }) {
  const reportedPosts = posts.filter(p => p.isReported);

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Shield className="w-8 h-8 text-blue-600" />
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Moderation Queue</h2>
          <p className="text-slate-500 text-sm italic font-serif">Review reported content and maintain community standards.</p>
        </div>
      </div>

      {reportedPosts.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-[12px] p-12 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">All caught up!</h3>
          <p className="text-slate-500 max-w-xs">There are no reported posts to review at this time.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-[1fr_80px_100px_100px] px-4 py-2 border-b border-slate-200 text-[11px] font-bold text-slate-400 uppercase tracking-widest font-mono">
            <span>Posted Content</span>
            <span>Reports</span>
            <span>Created</span>
            <span className="text-right">Actions</span>
          </div>
          {reportedPosts.map(post => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white border border-slate-200 rounded-[8px] p-4 group hover:border-blue-200 transition-all"
            >
              <div className="grid grid-cols-[1fr_80px_100px_200px] items-center gap-4">
                <div className="flex gap-3 min-w-0">
                  <img src={post.authorAvatar || avatarPlaceholder} referrerPolicy="no-referrer" className="w-10 h-10 rounded-[6px] object-cover shrink-0" alt={`Avatar of ${post.authorUsername}`} />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">@{post.authorUsername}</p>
                    <p className="text-xs text-slate-500 line-clamp-1">{post.content}</p>
                  </div>
                </div>
                <div className="font-mono text-sm text-red-600 font-bold flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {post.reports || 1}
                </div>
                <div className="text-xs text-slate-400 font-medium">
                  {post.createdAt}
                </div>
                <div className="flex items-center justify-end gap-2">
                    <button 
                      onClick={() => onApprove(post.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-green-100 hover:text-green-700 text-slate-600 rounded-[6px] text-xs font-bold transition-all"
                      aria-label="Approve post and dismiss report"
                    >
                      <CheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      Dismiss
                    </button>
                    <button 
                      onClick={() => onDelete(post.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-red-100 hover:text-red-700 text-slate-600 rounded-[6px] text-xs font-bold transition-all"
                      aria-label="Remove reported post"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Remove
                    </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProfilePage({ user, isOwnProfile, posts, communities, onLike, onReport }: { user: UserType, isOwnProfile?: boolean, posts: Post[], communities: Community[], onLike: (id: string) => void, onReport: (id: string) => void }) {
  const userPosts = posts.filter(p => p.authorId === user.id);
  
  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero / Header */}
      <div className="relative h-48 bg-slate-200 overflow-hidden lg:rounded-b-[12px]">
        {user.cover ? (
          <img src={user.cover} className="w-full h-full object-cover" alt="Cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-blue-600 to-indigo-700" />
        )}
      </div>
      
      <div className="px-6 -mt-16 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end gap-4 mb-8">
          <img 
            src={user.avatar || avatarPlaceholder} 
            referrerPolicy="no-referrer" 
            className="w-32 h-32 rounded-[12px] border-4 border-white object-cover shadow-lg bg-slate-100" 
            alt={user.name} 
          />
          <div className="flex-1 mb-2">
            <h2 className="text-2xl font-extrabold text-slate-900 leading-tight">{user.name}</h2>
            <p className="text-slate-500 font-medium tracking-tight">@{user.username}</p>
          </div>
          <div className="flex gap-2 mb-2">
            {isOwnProfile ? (
              <button 
                className="px-5 py-2.5 bg-blue-600 text-white rounded-[6px] font-bold text-sm hover:bg-blue-700 transition-all shadow-md shadow-blue-100"
                aria-label="Edit your profile settings"
              >
                Edit Profile
              </button>
            ) : (
              <>
                <button 
                  className="px-5 py-2.5 bg-blue-600 text-white rounded-[6px] font-bold text-sm hover:bg-blue-700 transition-all shadow-md shadow-blue-100"
                  aria-label={`Follow ${user.name}`}
                >
                  Follow
                </button>
                <button 
                  className="px-5 py-2.5 bg-white text-slate-700 border border-slate-200 rounded-[6px] font-bold text-sm hover:bg-slate-50 transition-all"
                  aria-label={`Send a direct message to ${user.name}`}
                >
                  Message
                </button>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
          <div className="flex flex-col gap-6">
            <div className="bg-white p-6 rounded-[8px] border border-slate-200 shadow-sm">
              <h3 className="text-[0.75rem] font-bold text-slate-500 uppercase tracking-widest mb-4">About</h3>
              <p className="text-slate-700 leading-relaxed italic font-serif text-lg">"{user.bio}"</p>
              
              <div className="flex gap-6 mt-6 pt-6 border-t border-slate-100">
                <div>
                  <p className="text-xl font-extrabold text-slate-900">{user.followers.toLocaleString()}</p>
                  <p className="text-[0.75rem] font-bold text-slate-500 uppercase tracking-widest">Followers</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-slate-900">{user.following.toLocaleString()}</p>
                  <p className="text-[0.75rem] font-bold text-slate-500 uppercase tracking-widest">Following</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4 border-b border-slate-200">
                <div className="flex gap-8">
                  <button className="px-1 py-4 text-blue-600 border-b-2 border-blue-600 font-bold text-sm">Posts</button>
                  <button className="px-1 py-4 text-slate-400 hover:text-slate-600 font-bold text-sm transition-colors">Media</button>
                  <button className="px-1 py-4 text-slate-400 hover:text-slate-600 font-bold text-sm transition-colors">Likes</button>
                </div>
              </div>

              {userPosts.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-[8px] border border-slate-200">
                  <p className="text-slate-400">No posts yet.</p>
                </div>
              ) : (
                <div className="flex flex-col">
                  {userPosts.map(post => (
                    <React.Fragment key={post.id}>
                      <PostCard post={post} onLike={onLike} onReport={onReport} />
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-white p-6 rounded-[8px] border border-slate-200 shadow-sm">
              <h3 className="text-[0.75rem] font-bold text-slate-500 uppercase tracking-widest mb-4">My Communities</h3>
              <div className="flex flex-col gap-4">
                {communities.slice(0, 3).map(community => (
                  <div key={community.id} className="flex items-center gap-3">
                    <span className="text-2xl shrink-0">{community.icon}</span>
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-slate-900 truncate">#{community.slug}</p>
                      <p className="text-xs text-slate-500 truncate">{community.memberCount.toLocaleString()} members</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NotificationsPage({ notifications, onMarkAsRead, onMarkAllAsRead, onClearAll }: { notifications: Notification[], onMarkAsRead?: (id: string) => void, onMarkAllAsRead?: () => void, onClearAll?: () => void }) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState({
    mentions: true,
    follows: true,
    comments: true,
    likes: true,
    announcements: true
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'mention': return <AtSign className="w-4 h-4 text-blue-600" />;
      case 'follow': return <UserPlus className="w-4 h-4 text-green-600" />;
      case 'comment': return <MessageSquare className="w-4 h-4 text-purple-600" />;
      case 'like': return <Heart className="w-4 h-4 text-red-600" />;
      default: return <Bell className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-extrabold text-slate-900">Notifications</h2>
        <div className="flex gap-4 items-center">
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors"
            title="Notification Settings"
          >
            <Settings className="w-5 h-5" />
          </button>
          <div className="w-px h-6 bg-slate-200 mx-1" />
          <button 
            onClick={onMarkAllAsRead}
            className="text-[0.85rem] font-bold text-blue-600 hover:underline"
            aria-label="Mark all notifications as read"
          >
            Mark all as read
          </button>
          <button 
            onClick={onClearAll}
            className="text-[0.85rem] font-bold text-red-600 hover:underline"
            aria-label="Clear all notifications"
          >
            Clear all
          </button>
        </div>
      </div>

      {/* Settings Modal */}
      <AnimatePresence>
        {isSettingsOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSettingsOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[16px] shadow-2xl overflow-hidden border border-slate-200"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">Notification Settings</h3>
                    <p className="text-sm text-slate-500 italic font-serif">Choose what you want to be notified about.</p>
                  </div>
                  <button onClick={() => setIsSettingsOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                    <X className="w-5 h-5 text-slate-500" />
                  </button>
                </div>

                <div className="space-y-4">
                  {[
                    { id: 'mentions', label: 'Mentions', icon: AtSign, color: 'text-blue-600' },
                    { id: 'follows', label: 'New Followers', icon: UserPlus, color: 'text-green-600' },
                    { id: 'comments', label: 'Comments', icon: MessageSquare, color: 'text-purple-600' },
                    { id: 'likes', label: 'Likes & Upvotes', icon: Heart, color: 'text-red-600' },
                    { id: 'announcements', label: 'Announcements', icon: Bell, color: 'text-amber-500' },
                  ].map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 rounded-[12px] bg-slate-50 border border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 bg-white rounded-[8px] border border-slate-100 ${item.color}`} aria-hidden="true">
                          <item.icon className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-slate-700" id={`label-${item.id}`}>{item.label}</span>
                      </div>
                      <button 
                        role="switch"
                        aria-checked={settings[item.id as keyof typeof settings]}
                        aria-labelledby={`label-${item.id}`}
                        onClick={() => toggleSetting(item.id as keyof typeof settings)}
                        className={`p-1 transition-colors ${settings[item.id as keyof typeof settings] ? 'text-blue-600' : 'text-slate-300'}`}
                        aria-label={`Toggle ${item.label} notifications`}
                      >
                        {settings[item.id as keyof typeof settings] ? (
                          <ToggleRight className="w-8 h-8" aria-hidden="true" />
                        ) : (
                          <ToggleLeft className="w-8 h-8" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100">
                  <button 
                    onClick={() => setIsSettingsOpen(false)}
                    className="w-full py-3 bg-blue-600 text-white rounded-[10px] font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-[0.98]"
                  >
                    Save Preferences
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-px bg-slate-200 rounded-[12px] overflow-hidden border border-slate-200 shadow-sm">
        {notifications.length === 0 ? (
          <div className="bg-white p-12 text-center text-slate-400 font-medium">
            No notifications yet.
          </div>
        ) : (
          notifications.map(notification => (
            <motion.div 
              key={notification.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => onMarkAsRead?.(notification.id)}
              className={`p-5 flex gap-4 transition-colors cursor-pointer relative ${notification.isRead ? 'bg-white hover:bg-slate-50' : 'bg-blue-50/30 hover:bg-blue-50/50 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1.5 before:bg-blue-600'}`}
              role="button"
              aria-label={`Notification: ${notification.fromUserName} ${notification.message}. ${notification.isRead ? 'Read' : 'Unread'}`}
            >
              <div className="relative shrink-0">
                <img src={notification.fromUserAvatar} referrerPolicy="no-referrer" className="w-12 h-12 rounded-[10px] object-cover" alt="" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100">
                  {getIcon(notification.type)}
                </div>
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <p className="text-[0.95rem] text-slate-700 leading-snug">
                  <span className="font-extrabold text-slate-900">{notification.fromUserName}</span> {notification.message}
                </p>
                <span className="text-[0.75rem] font-bold text-slate-400 uppercase tracking-tighter font-mono">{notification.createdAt}</span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

export function MessagesPage({ conversations, onSendMessage }: { conversations: Conversation[], onSendMessage?: (conversationId: string, text: string) => void }) {
  const [activeConversationId, setActiveConversationId] = useState<string | null>(conversations[0]?.id || null);
  const activeConversation = conversations.find(c => c.id === activeConversationId);
  const [newMessage, setNewMessage] = useState('');

  const handleSend = () => {
    if (!newMessage.trim() || !activeConversationId || !onSendMessage) return;
    onSendMessage(activeConversationId, newMessage);
    setNewMessage('');
  };

  return (
    <div className="h-full flex flex-col lg:flex-row overflow-hidden bg-white">
      {/* Conversation List */}
      <div className={`w-full lg:w-80 flex-shrink-0 border-r border-slate-200 flex flex-col ${activeConversationId ? 'hidden lg:flex' : 'flex'}`}>
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-extrabold text-slate-900">Messages</h2>
            <button className="p-2 hover:bg-slate-100 rounded-[8px] text-blue-600 transition-colors" aria-label="Compose new message">
              <Plus className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" aria-hidden="true" />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              aria-label="Search conversations"
              className="w-full pl-9 pr-4 py-2 bg-slate-100 border border-slate-200 rounded-[8px] text-sm focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map(conversation => (
            <button
              key={conversation.id}
              onClick={() => setActiveConversationId(conversation.id)}
              className={`w-full p-4 flex gap-3 hover:bg-slate-50 transition-colors border-b border-slate-100 text-left relative ${activeConversationId === conversation.id ? 'bg-blue-50/50' : ''}`}
              aria-label={`Conversation with ${conversation.participantName}`}
            >
              <img src={conversation.participantAvatar} referrerPolicy="no-referrer" className="w-12 h-12 rounded-[10px] object-cover shrink-0" alt="" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-bold text-slate-900 truncate">{conversation.participantName}</span>
                  <span className="text-[0.7rem] font-bold text-slate-400 uppercase tracking-tighter">{conversation.updatedAt}</span>
                </div>
                <p className={`text-sm truncate ${conversation.unreadCount > 0 ? 'font-bold text-slate-900' : 'text-slate-500'}`}>
                  {conversation.lastMessage}
                </p>
              </div>
              {conversation.unreadCount > 0 && (
                <div className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-md shadow-blue-200">
                  {conversation.unreadCount}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* active Conversation */}
      {activeConversation ? (
        <div className={`flex-1 flex flex-col min-w-0 ${!activeConversationId ? 'hidden lg:flex' : 'flex'}`}>
          <div className="p-4 border-b border-slate-200 flex items-center gap-3">
            <button onClick={() => setActiveConversationId(null)} className="p-2 lg:hidden text-slate-500 hover:bg-slate-50 rounded-[6px]" aria-label="Back to conversation list">
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <img src={activeConversation.participantAvatar} referrerPolicy="no-referrer" className="w-10 h-10 rounded-[8px] object-cover" alt="" />
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">{activeConversation.participantName}</h3>
              <p className="text-[0.7rem] font-bold text-green-600 uppercase tracking-tighter">Online</p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 bg-slate-50/30">
            {activeConversation.messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.senderId === 'u1' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] p-3 rounded-[12px] text-sm shadow-sm ${msg.senderId === 'u1' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white text-slate-700 leading-relaxed border border-slate-200 rounded-bl-none'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 bg-white border-t border-slate-200">
            <div className="flex items-center gap-2 bg-slate-100 p-2 rounded-[12px] border border-slate-200 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
              <input 
                type="text" 
                placeholder="Type a message..." 
                aria-label="Message content"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm px-2 py-1.5"
              />
              <button 
                onClick={handleSend}
                disabled={!newMessage.trim()}
                className="p-2 bg-blue-600 text-white rounded-[8px] hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-blue-100"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-12 text-slate-400 font-medium bg-slate-50/30">
          <div className="w-16 h-16 bg-white rounded-[20px] shadow-sm flex items-center justify-center mb-4 border border-slate-100">
            <Mail className="w-8 h-8 text-blue-100" aria-hidden="true" />
          </div>
          <p className="max-w-xs font-serif italic text-lg">Select a conversation to start messaging your community members.</p>
        </div>
      )}
    </div>
  );
}

export function CommunityPage({ community, posts, onLike, onReport }: { community: Community, posts: Post[], onLike: (id: string) => void, onReport: (id: string) => void }) {
  const communityPosts = posts.filter(p => p.communityId === community.id);

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="bg-white rounded-[16px] overflow-hidden border border-slate-200 shadow-sm mb-8">
        <div className="h-32 bg-slate-900 relative">
          <div className="absolute -bottom-8 left-8 w-20 h-20 bg-white rounded-[12px] shadow-lg flex items-center justify-center text-4xl border border-slate-100">
            {community.icon}
          </div>
        </div>
        <div className="pt-10 pb-6 px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="min-w-0">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-1">{community.name}</h1>
            <p className="text-blue-600 font-bold mb-3">#{community.slug}</p>
            <p className="text-slate-600 leading-relaxed mb-4 max-w-2xl">{community.description}</p>
            <div className="flex items-center gap-4 text-slate-500 text-sm font-medium">
              <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {community.memberCount.toLocaleString()} Members</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Created 2026</span>
            </div>
          </div>
          <button className="px-8 py-3 bg-blue-600 text-white rounded-[8px] font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-200 shrink-0">
            Join Community
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Community Feed</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-[6px] text-xs font-bold">Latest</button>
            <button className="px-3 py-1.5 hover:bg-slate-50 text-slate-500 rounded-[6px] text-xs font-bold transition-all">Popular</button>
          </div>
        </div>

        {communityPosts.length > 0 ? (
          <div className="flex flex-col">
            {communityPosts.map((post) => (
              <React.Fragment key={post.id}>
                <PostCard post={post} onLike={onLike} onReport={onReport} />
              </React.Fragment>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-white rounded-[12px] border border-slate-200 border-dashed">
            <p className="text-slate-400 font-serif italic text-lg">No posts yet in this community. Be the first to start the conversation!</p>
          </div>
        )}
      </div>
    </div>
  );
}
