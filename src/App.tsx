/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar, Sidebar, PostCard, PostComposer, RightSidebar, CreateCommunityModal, ModeratorDashboard, ProfilePage, ExplorePage, NotificationsPage, MessagesPage, CommunityPage } from './components/SocialComponents';
import { CURRENT_USER, COMMUNITIES, MOCK_POSTS, MOCK_NOTIFICATIONS, MOCK_CONVERSATIONS, MOCK_USERS } from './constants';
import { Community, User } from './types';
import { Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [communities, setCommunities] = useState<Community[]>(COMMUNITIES);
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [conversations, setConversations] = useState(MOCK_CONVERSATIONS);
  const [currentView, setCurrentView] = useState('feed'); // 'feed' | 'moderator' | 'profile' | 'explore' | 'notifications' | 'messages' | 'community'
  const [viewedUser, setViewedUser] = useState<User>(CURRENT_USER);
  const [activeCommunity, setActiveCommunity] = useState<Community | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    const results = MOCK_USERS.filter(user => 
      user.name.toLowerCase().includes(query.toLowerCase()) || 
      user.username.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(results);
  };

  const handleUserSelect = (user: User) => {
    setViewedUser(user);
    setCurrentView('profile');
    setActiveCommunity(null);
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleCommunitySelect = (community: Community) => {
    setActiveCommunity(community);
    setCurrentView('community');
  };

  const handleCreateCommunity = (newCommunityData: Omit<Community, 'id' | 'memberCount'>) => {
    const newCommunity: Community = {
      ...newCommunityData,
      id: `c${communities.length + 1}`,
      memberCount: 1, // New community starts with 1 member (the creator)
    };
    
    setCommunities([newCommunity, ...communities]);
  };

  const handleLike = (postId: string) => {
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        const isLiked = !post.isLiked;
        return {
          ...post,
          isLiked,
          likes: isLiked ? post.likes + 1 : post.likes - 1
        };
      }
      return post;
    }));
  };

  const handleReport = (postId: string) => {
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isReported: true,
          reports: (post.reports || 0) + 1
        };
      }
      return post;
    }));
    alert('Post reported. Thank you for helping keep our community safe!');
  };

  const handleApprove = (postId: string) => {
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isReported: false,
          reports: 0
        };
      }
      return post;
    }));
  };

  const handleDeletePost = (postId: string) => {
    setPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
  };

  const handleSendMessage = (conversationId: string, text: string) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        const newMessage = {
          id: `msg-${Date.now()}`,
          senderId: CURRENT_USER.id,
          text,
          createdAt: 'Just now'
        };
        return {
          ...conv,
          lastMessage: text,
          updatedAt: 'Just now',
          messages: [...conv.messages, newMessage]
        };
      }
      return conv;
    }));
  };

  const handleMarkNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const handleMarkAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'explore':
        return <ExplorePage communities={communities} onUserSelect={handleUserSelect} onCommunitySelect={handleCommunitySelect} />;
      case 'community':
        return activeCommunity ? (
          <CommunityPage 
            community={activeCommunity} 
            posts={posts} 
            onLike={handleLike} 
            onReport={handleReport} 
          />
        ) : null;
      case 'notifications':
        return (
          <NotificationsPage 
            notifications={notifications} 
            onMarkAsRead={handleMarkNotificationAsRead}
            onMarkAllAsRead={handleMarkAllNotificationsAsRead}
            onClearAll={handleClearNotifications}
          />
        );
      case 'messages':
        return <MessagesPage conversations={conversations} onSendMessage={handleSendMessage} />;
      case 'profile':
        return (
          <ProfilePage 
            user={viewedUser} 
            isOwnProfile={viewedUser.id === CURRENT_USER.id}
            posts={posts} 
            communities={communities}
            onLike={handleLike}
            onReport={handleReport}
          />
        );
      case 'moderator':
        return (
          <ModeratorDashboard 
            posts={posts} 
            onApprove={handleApprove} 
            onDelete={handleDeletePost} 
          />
        );
      default:
        return (
          <div className="max-w-2xl mx-auto px-6 py-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[1.25rem] font-bold text-slate-900">Recommended for you</h2>
            </div>
            
            <PostComposer user={CURRENT_USER} />
            
            <div className="flex flex-col">
              {posts.map((post) => (
                <React.Fragment key={post.id}>
                  <PostCard post={post} onLike={handleLike} onReport={handleReport} />
                </React.Fragment>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar onMenuClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} isOpen={isMobileMenuOpen} />
      
      <CreateCommunityModal 
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreateCommunity}
      />
      
      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] lg:hidden"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[280px] bg-white z-[70] p-6 lg:hidden overflow-y-auto"
            >
              <Sidebar 
                user={CURRENT_USER} 
                communities={communities} 
                active={currentView === 'community' && activeCommunity ? `community-${activeCommunity.id}` : currentView} 
                className="w-full"
                onCreateCommunity={() => {
                  setIsMobileMenuOpen(false);
                  setIsCreateModalOpen(true);
                }}
                onNavigate={(view) => {
                  if (view === 'profile') setViewedUser(CURRENT_USER);
                  setCurrentView(view);
                  setActiveCommunity(null);
                  setIsMobileMenuOpen(false);
                }}
                onCommunitySelect={(community) => {
                  handleCommunitySelect(community);
                  setIsMobileMenuOpen(false);
                }}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="max-w-[1440px] mx-auto flex h-screen overflow-hidden">
        {/* Desktop Sidebar */}
        <Sidebar 
          user={CURRENT_USER} 
          communities={communities} 
          active={currentView === 'community' && activeCommunity ? `community-${activeCommunity.id}` : currentView} 
          className="hidden lg:flex w-[240px] shrink-0 p-6"
          onCreateCommunity={() => setIsCreateModalOpen(true)}
          onNavigate={(view) => {
            if (view === 'profile') setViewedUser(CURRENT_USER);
            setCurrentView(view);
            setActiveCommunity(null);
          }}
          onCommunitySelect={handleCommunitySelect}
        />

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 min-h-screen pt-16 lg:pt-0 overflow-y-auto no-scrollbar bg-slate-50 border-x border-slate-200">
          <header className="sticky top-0 bg-white border-b border-slate-200 z-40 px-6 h-16 flex items-center justify-between hidden lg:flex">
            <h1 className="text-[1.1rem] font-bold text-slate-900">
              {currentView === 'feed' ? 'Community Feed' : currentView.charAt(0).toUpperCase() + currentView.slice(1)}
            </h1>
            <div className="flex items-center gap-4">
              <div className="relative w-64" role="combobox" aria-haspopup="listbox" aria-expanded={searchResults.length > 0} aria-owns="global-search-results">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400">
                  <Search className="w-4 h-4" aria-hidden="true" />
                </span>
                <input 
                  type="text" 
                  placeholder="Search users..." 
                  aria-label="Search users on GoGo"
                  aria-autocomplete="list"
                  aria-controls="global-search-results"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-100 border border-slate-200 rounded-[6px] text-sm text-slate-600 focus:outline-none focus:border-blue-500 transition-all font-medium"
                />
                
                <AnimatePresence>
                  {searchResults.length > 0 && (
                    <motion.div 
                      id="global-search-results"
                      role="listbox"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-[8px] shadow-xl overflow-hidden z-50 max-h-80 overflow-y-auto"
                    >
                      {searchResults.map((user, idx) => (
                        <button
                          key={user.id}
                          role="option"
                          aria-selected="false"
                          id={`search-option-${idx}`}
                          onClick={() => handleUserSelect(user)}
                          className="w-full p-3 flex items-center gap-3 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 text-left focus:bg-slate-50 focus:outline-none"
                          aria-label={`Select ${user.name} (@${user.username})`}
                        >
                          <img src={user.avatar} referrerPolicy="no-referrer" className="w-10 h-10 rounded-[8px] object-cover" alt="" aria-hidden="true" />
                          <div className="min-w-0">
                            <p className="font-bold text-slate-900 text-sm truncate">{user.name}</p>
                            <p className="text-xs text-slate-500 truncate">@{user.username}</p>
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {currentView === 'feed' && (
                <div 
                  className="text-[0.8rem] text-slate-500 font-semibold px-2 py-1 bg-white border border-slate-200 rounded-[4px] cursor-pointer hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  role="button"
                  tabIndex={0}
                  aria-label="Sort feed. Current setting: Popular"
                >
                  Sort: Popular
                </div>
              )}
            </div>
          </header>
          {renderContent()}
        </main>

        {/* Desktop Right Sidebar */}
        <div className="hidden xl:block w-[280px] shrink-0 h-screen bg-white">
          <RightSidebar communities={communities} />
        </div>
      </div>
    </div>
  );
}
