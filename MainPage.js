import React, { useState } from 'react';

export default function MainPage({ userEmail }) {
  const [activeTab, setActiveTab] = useState('education');
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Campus will be closed on 15th August', read: false },
    { id: 2, message: 'New course on React.js available', read: false },
  ]);

  const [messages] = useState([
    { id: 1, from: 'Anna', content: 'Hey, did you check the latest lecture notes?', time: '10:30 AM' },
    { id: 2, from: 'Raj', content: 'Looking for study group for Advanced JS.', time: '9:15 AM' },
  ]);

  const [collaborationPosts] = useState([
    { id: 1, author: 'Prof. Kumar', role: 'Senior', content: 'Discussing research collaboration opportunities.', postedAt: '2 days ago' },
    { id: 2, author: 'Leena', role: 'Colleague', content: 'Anyone interested in forming a study group?', postedAt: '5 days ago' },
  ]);

  const [answersNotes] = useState([
    { id: 1, question: 'What are React hooks?', answer: 'Hooks allow state and lifecycle methods in functional components.', notes: 'Check official React docs for useState and useEffect.' },
    { id: 2, question: 'How to optimize React app?', answer: 'Using memoization and lazy loading.', notes: 'Refer to React performance optimization guides.' },
  ]);

  const [previousPapers] = useState([
    { id: 1, course: 'React Fundamentals', year: 2023, link: '#react-2023-paper.pdf' },
    { id: 2, course: 'Advanced JavaScript', year: 2022, link: '#js-2022-paper.pdf' },
  ]);

  const [lectureVideos] = useState([
    { id: 1, title: 'React Fundamentals - Introduction', url: '#react-fundamentals-vid' },
    { id: 2, title: 'Advanced JS - Async Patterns', url: '#advanced-js-async-vid' },
  ]);

  const [user] = useState({
    name: 'Sai',
    email: userEmail || 'user@example.edu',
  });

  const markRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const tabs = [
    { id: 'education', label: 'Education', icon: 'fas fa-book' },
    { id: 'alerts', label: 'Alerts', icon: 'fas fa-bell' },
    { id: 'buzz', label: 'Campus Buzz', icon: 'fas fa-bullhorn' },
    { id: 'qna', label: 'Q&A', icon: 'fas fa-question-circle' },
    { id: 'papers', label: 'Prev. Year Papers', icon: 'fas fa-file-alt' },
    { id: 'collaboration', label: 'Collaboration', icon: 'fas fa-users' },
    { id: 'messaging', label: 'Messaging', icon: 'fas fa-comments' },
    { id: 'answersNotes', label: 'Answers & Notes', icon: 'fas fa-sticky-note' },
    { id: 'lectureVideos', label: 'Lecture Videos', icon: 'fas fa-video' },
  ];

  return (
    <div style={styles.pageWrapper}>
      <header style={styles.topbar}>
        <div style={styles.topbarInner}>
          <div style={styles.logo}>
            <div style={styles.logoBadge}>
              <i className="fas fa-graduation-cap" style={{ color: 'white' }} />
            </div>
            Uni-Talk
          </div>
          <nav style={styles.navBar}>
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    ...styles.navBtnHeader,
                    backgroundColor: isActive ? '#00b3b3' : 'transparent',
                    color: isActive ? 'white' : '#eef5f5',
                    boxShadow: isActive ? '0 2px 8px rgba(0,179,179,0.4)' : 'none',
                    transform: isActive ? 'scale(1.05)' : 'scale(1)',
                    transition: 'all 0.3s ease',
                  }}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <i className={tab.icon} style={{ marginRight: 6 }}></i> {tab.label}
                </button>
              );
            })}
          </nav>
          <div style={styles.userInfo}>
            <i className="fas fa-user-circle" style={{ fontSize: 30, marginRight: 8 }} />
            <div>
              <div style={styles.userName}>{user.name}</div>
              <a href={`mailto:${user.email}`} style={styles.userEmail}>{user.email}</a>
            </div>
          </div>
        </div>
      </header>

      <main style={styles.mainShell}>
        <section style={styles.feed} key={activeTab}>
          {activeTab === 'education' && (
            <>
              <h2 style={styles.sectionTitle}>Education</h2>
              <div style={styles.card}>
                <h3>React Fundamentals</h3>
                <p>Learn the basics of React.js including components, props, and state management.</p>
                <button style={styles.cardBtn}>Enroll Now</button>
              </div>
              <div style={styles.card}>
                <h3>Advanced JavaScript</h3>
                <p>Dive deeper into ES6+, asynchronous programming, and JavaScript best practices.</p>
                <button style={styles.cardBtn}>Enroll Now</button>
              </div>
            </>
          )}

          {activeTab === 'alerts' && (
            <>
              <h2 style={styles.sectionTitle}>Alerts</h2>
              {notifications.length === 0 ? (
                <p style={styles.emptyMessage}>No new alerts.</p>
              ) : (
                <ul style={styles.notificationList}>
                  {notifications.map((note) => (
                    <li
                      key={note.id}
                      onClick={() => markRead(note.id)}
                      style={{
                        ...styles.notification,
                        backgroundColor: note.read ? '#f0f0f0' : '#d1f5f5',
                        cursor: 'pointer',
                      }}
                    >
                      {note.message}
                      {!note.read && <span style={styles.newBadge}>New</span>}
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}

          {activeTab === 'buzz' && (
            <>
              <h2 style={styles.sectionTitle}>Campus Buzz</h2>
              {collaborationPosts.length === 0 ? (
                <p style={styles.emptyMessage}>No buzz available.</p>
              ) : (
                <>
                  <div style={styles.post}>
                    <h4>Spring Cultural Fest</h4>
                    <p>Join us on March 10th for music, dance, and fun activities across campus!</p>
                    <small>Posted 3 days ago</small>
                  </div>
                  <div style={styles.post}>
                    <h4>Guest Lecture on AI</h4>
                    <p>Don’t miss the guest lecture by Dr. Smith on emerging AI trends, March 15th.</p>
                    <small>Posted 1 week ago</small>
                  </div>
                </>
              )}
            </>
          )}

          {activeTab === 'qna' && (
            <>
              <h2 style={styles.sectionTitle}>Q&A Section</h2>
              <div style={styles.post}>
                <h4>How to start learning React?</h4>
                <p>Start with the official React docs and build small projects to practice!</p>
              </div>
              <div style={styles.post}>
                <h4>What are React hooks?</h4>
                <p>Hooks allow you to use state and other React features without writing class components.</p>
              </div>
              <button style={styles.askBtn}>Ask a Question</button>
            </>
          )}

          {activeTab === 'papers' && (
            <>
              <h2 style={styles.sectionTitle}>Previous Year Papers</h2>
              {previousPapers.length === 0 ? (
                <p style={styles.emptyMessage}>No papers available.</p>
              ) : (
                <ul style={styles.paperList}>
                  {previousPapers.map((paper) => (
                    <li key={paper.id} style={styles.paperItem}>
                      <strong>{paper.course}</strong> - {paper.year}
                      <a href={paper.link} style={styles.paperLink} download>
                        Download
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}

          {activeTab === 'collaboration' && (
            <>
              <h2 style={styles.sectionTitle}>Collaboration</h2>
              {collaborationPosts.length === 0 ? (
                <p style={styles.emptyMessage}>No posts yet.</p>
              ) : (
                collaborationPosts.map((post) => (
                  <div key={post.id} style={styles.post}>
                    <h4>
                      {post.author} <small style={{ fontWeight: 'normal' }}>({post.role})</small>
                    </h4>
                    <p>{post.content}</p>
                    <small>Posted {post.postedAt}</small>
                  </div>
                ))
              )}
              <button style={styles.askBtn}>Create Post</button>
            </>
          )}

          {activeTab === 'messaging' && (
            <>
              <h2 style={styles.sectionTitle}>Messaging</h2>
              {messages.length === 0 ? (
                <p style={styles.emptyMessage}>No messages.</p>
              ) : (
                <ul style={styles.messageList}>
                  {messages.map((msg) => (
                    <li key={msg.id} style={styles.messageItem}>
                      <strong>{msg.from}</strong>: {msg.content} <small>({msg.time})</small>
                    </li>
                  ))}
                </ul>
              )}
              <button style={styles.askBtn}>New Message</button>
            </>
          )}

          {activeTab === 'answersNotes' && (
            <>
              <h2 style={styles.sectionTitle}>Answers & Notes</h2>
              {answersNotes.length === 0 ? (
                <p style={styles.emptyMessage}>No answers or notes available.</p>
              ) : (
                answersNotes.map((entry) => (
                  <div key={entry.id} style={styles.post}>
                    <h4>Q: {entry.question}</h4>
                    <p>
                      <strong>Answer:</strong> {entry.answer}
                    </p>
                    <p>
                      <strong>Notes:</strong> {entry.notes}
                    </p>
                  </div>
                ))
              )}
              <button style={styles.askBtn}>Add Entry</button>
            </>
          )}

          {activeTab === 'lectureVideos' && (
            <>
              <h2 style={styles.sectionTitle}>Lecture Videos</h2>
              {lectureVideos.length === 0 ? (
                <p style={styles.emptyMessage}>No lecture videos available.</p>
              ) : (
                lectureVideos.map((video) => (
                  <div key={video.id} style={styles.lectureVideo}>
                    <h4>{video.title}</h4>
                    <video controls style={{ maxWidth: '100%' }}>
                      <source src={video.url} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                ))
              )}
            </>
          )}
        </section>

        <aside style={styles.asideRight}>
          <h3 style={styles.quickAccessTitle}>Quick Access</h3>
          <ul style={styles.quickAccessList}>
            <li>
              <a href="#profile" style={styles.quickAccessLink}>
                My Profile
              </a>
            </li>
            <li>
              <a href="#grades" style={styles.quickAccessLink}>
                Grades
              </a>
            </li>
            <li>
              <a href="#calendar" style={styles.quickAccessLink}>
                Academic Calendar
              </a>
            </li>
            <li>
              <a href="#settings" style={styles.quickAccessLink}>
                Settings
              </a>
            </li>
            <li>
              <a href="#logout" style={styles.quickAccessLink}>
                Logout
              </a>
            </li>
          </ul>
        </aside>
      </main>

      <footer style={styles.footer}>
        <div>© 2025 Uni-Talk</div>
        <div>
          <a href="#about" style={styles.footerLink}>
            About
          </a>
          <a href="#guidelines" style={styles.footerLink}>
            Guidelines
          </a>
          <a href="#contact" style={styles.footerLink}>
            Contact
          </a>
          <a href="#privacy" style={styles.footerLink}>
            Privacy
          </a>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          0% {opacity: 0;}
          100% {opacity: 1;}
        }
        section {
          animation: fadeIn 0.5s ease;
        }
        button:hover {
          background-color: #009999 !important;
          color: white !important;
          transition: all 0.3s ease;
        }
        a:hover {
          color: #009999;
          transition: color 0.3s ease;
        }
      `}</style>
    </div>
  );
}

const styles = {
  pageWrapper: {
    fontFamily: "'Poppins', sans-serif",
    background: '#f9fafb',
    minHeight: '100vh',
    color: '#333',
    display: 'flex',
    flexDirection: 'column',
  },
  topbar: {
    backgroundColor: '#008080',
    color: 'white',
    padding: '1rem 2rem',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: '0 3px 8px rgba(0,0,0,0.15)',
  },
  topbarInner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: 1300,
    margin: '0 auto',
    gap: 20,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    fontWeight: 700,
    fontSize: 28,
  },
  logoBadge: {
    backgroundColor: '#00b3b3',
    borderRadius: '50%',
    width: 48,
    height: 48,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    animation: 'pulse 2.5s infinite',
    color: 'white',
    fontSize: 22,
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    fontWeight: 600,
  },
  userName: {
    fontWeight: 700,
    fontSize: 18,
  },
  userEmail: {
    fontSize: 14,
    color: '#daf1f1',
    textDecoration: 'none',
  },
  navBar: {
    display: 'flex',
    gap: 14,
    flexGrow: 1,
    justifyContent: 'center',
  },
  navBtnHeader: {
    display: 'flex',
    alignItems: 'center',
    padding: '8px 18px',
    fontSize: 16,
    fontWeight: '600',
    border: 'none',
    borderRadius: 12,
    cursor: 'pointer',
    backgroundColor: 'transparent',
    userSelect: 'none',
    transition: 'all 0.3s ease',
    color: '#eef5f5',
  },
  mainShell: {
    display: 'flex',
    maxWidth: 1300,
    margin: '2rem auto 3rem',
    gap: '2rem',
    padding: '0 1.5rem',
    flexGrow: 1,
    alignItems: 'flex-start',
  },
  feed: {
    flexGrow: 1,
    background: 'white',
    borderRadius: 16,
    padding: '2rem',
    boxShadow: '0 2px 20px rgba(0,0,0,0.07)',
    maxHeight: '85vh',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  sectionTitle: {
    fontSize: 28,
    marginBottom: 20,
    color: '#007b7b',
    borderBottom: '3px solid #00b3b3',
    paddingBottom: 12,
  },
  card: {
    backgroundColor: '#e8f7f7',
    padding: 20,
    marginBottom: 20,
    borderRadius: 12,
    boxShadow: '0 3px 6px rgba(0,179,179,0.15)',
    maxWidth: 600,
    display: 'flex',
    flexDirection: 'column',
  },
  cardBtn: {
    marginTop: 10,
    padding: '8px 18px',
    fontWeight: 600,
    fontSize: 16,
    color: 'white',
    backgroundColor: '#007b7b',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    alignSelf: 'start',
  },
  notificationList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    maxWidth: 600,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  notification: {
    padding: '12px 18px',
    borderRadius: 10,
    boxShadow: '0 2px 5px rgba(0,0,0,0.06)',
    fontSize: 16,
    position: 'relative',
    userSelect: 'none',
  },
  newBadge: {
    backgroundColor: '#009999',
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    padding: '2px 6px',
    borderRadius: 8,
    position: 'absolute',
    top: 8,
    right: 12,
  },
  post: {
    padding: 20,
    borderRadius: 12,
    border: '1px solid #ddd',
    backgroundColor: '#fafafa',
    maxWidth: 600,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  askBtn: {
    marginTop: 20,
    padding: '10px 22px',
    fontWeight: 600,
    fontSize: 17,
    color: 'white',
    backgroundColor: '#009999',
    border: 'none',
    borderRadius: 10,
    cursor: 'pointer',
    alignSelf: 'flex-start',
  },
  asideRight: {
    flex: '0 0 280px',
    background: 'white',
    borderRadius: 16,
    padding: '1.5rem 2rem',
    boxShadow: '0 2px 14px rgba(0,0,0,0.06)',
    display: 'flex',
    flexDirection: 'column',
    gap: 18,
    maxHeight: '85vh',
    overflowY: 'auto',
  },
  quickAccessTitle: {
    fontWeight: 700,
    fontSize: 22,
    marginBottom: 12,
    color: '#008080',
    textAlign: 'center',
  },
  quickAccessList: {
    listStyleType: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  quickAccessLink: {
    color: '#007b7b',
    textDecoration: 'none',
    fontSize: 17,
    fontWeight: 600,
    cursor: 'pointer',
    padding: '8px 12px',
    borderRadius: 8,
    transition: 'background-color 0.3s ease',
  },
  quickAccessLinkHover: {
    backgroundColor: '#d1f5f5',
  },
  footer: {
    backgroundColor: '#008080',
    color: 'white',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    flexShrink: 0,
    fontWeight: 600,
    fontSize: 14,
  },
  footerLink: {
    color: '#a1dadb',
    textDecoration: 'none',
    marginLeft: 20,
    fontWeight: 600,
    cursor: 'pointer',
  },
  paperList: {
    listStyleType: 'none',
    paddingLeft: 0,
    maxWidth: 600,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  paperItem: {
    backgroundColor: '#e8f7f7',
    padding: 14,
    borderRadius: 10,
    boxShadow: '0 1px 3px rgba(0,179,179,0.1)',
    fontSize: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  paperLink: {
    color: '#007b7b',
    textDecoration: 'none',
    fontWeight: 600,
    marginLeft: 12,
  },
  messageList: {
    listStyleType: 'none',
    paddingLeft: 0,
    maxWidth: 600,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  messageItem: {
    backgroundColor: '#d1f5f5',
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lectureVideo: {
    marginBottom: 20,
    borderRadius: 12,
    padding: 10,
    backgroundColor: '#fafafa',
    border: '1px solid #ddd',
    maxWidth: 600,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  emptyMessage: {
    fontStyle: 'italic',
    color: '#666',
    maxWidth: 600,
  },
};
