import { useState, useEffect } from "react";
import Dither from "../components/Dither";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { FaEllipsisV } from "react-icons/fa";
import { FcLikePlaceholder } from "react-icons/fc";
import { FaRegCommentDots } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import "./Community.css";
export default function Community() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [content, setContent] = useState("");
  const [posting, setPosting] = useState(false);
  const fetchPosts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/posts", {
        method: "GET",
        credentials: "include",
      });
      const data = await response.json();
      if (response.ok) {
        setPosts(data.posts);
      } else {
        setError("Error loading the posts!");
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchPosts();
  }, []);
  const getTimeAgo = (date) => {
    const now = new Date();
    const postDate = new Date(date);

    const diff = Math.floor((now - postDate) / 1000);

    if (diff < 60) return "Just now";

    const minutes = Math.floor(diff / 60);
    if (minutes < 60) return `${minutes} minutes ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hours ago`;

    const days = Math.floor(hours / 24);
    if (days < 30) return `${days} days ago`;

    const months = Math.floor(days / 30);
    if (months < 12) return `${months} months ago`;

    const years = Math.floor(days / 365);
    return `${years} years ago`;
  };
  const createPost = async () => {
    if (!content.trim()) {
      setError("Post cannot be empty!");
      return;
    }
    try {
      setPosting(true);
      setError("");
      const response = await fetch("http://localhost:5000/api/posts", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content }),
      });

      const data = await response.json();
      if (response.ok) {
        setContent("");
        await fetchPosts();
      } else {
        setError(data.message || "Error creating post!");
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setPosting(false);
    }
  };
  return (
    <div className="community-page">
      <div className="bg-animation">
        <Dither
          waveColor={[0.82, 0.9, 0.8]}
          disableAnimation={true}
          enableMouseInteraction={true}
          mouseRadius={0.2}
          colorNum={20.3}
          waveAmplitude={0.07}
          waveFrequency={7.7}
          waveSpeed={0.05}
          backgroundColor={[1, 1, 1]}
        />
      </div>
      <Navbar />
      <div className="community-layout">
        <div className="community-content">
          {loading && <p>Loading posts...</p>}

          {error && <p className="error-message">{error}</p>}

          {!loading &&
            !error &&
            posts.map((post) => (
              <div className="card feed" key={post._id}>
                <img
                  className="post-profile"
                  src={post.user.profilePic}
                  alt={post.user.username}
                />
                <div className="post-content">
                  <div className="post-header">
                    <div className="post-texts">
                      <h2>{post.user.username}</h2>
                      <span className="light-text">
                        {getTimeAgo(post.createdAt)}
                      </span>
                    </div>
                    <FaEllipsisV />
                  </div>
                  <div className="post-qoutes">
                    <p>{post.content}</p>
                  </div>
                  <div className="post-reacts">
                    <span className="likes">
                      <div className="icon">
                        <FcLikePlaceholder />{" "}
                      </div>
                      <p>
                        {" "}
                        {post.likes.length}
                        {post.likes.length === 1 ? " Like" : " Likes"}
                      </p>
                    </span>
                    <span className="comments">
                      <div className="icon">
                        <FaRegCommentDots />
                      </div>
                      <p>
                        {" "}
                        {post.comments.length}
                        {post.comments.length === 1 ? " Comment" : " Comments"}
                      </p>
                    </span>
                  </div>
                  {post.comments.length > 0 && (
                    <div className="top-comment">
                      <p>{post.comments[post.comments.length - 1].content}</p>
                    </div>
                  )}
                  <span className="all-comments">View all comments v</span>
                </div>
              </div>
            ))}
          <div className="card my-post">
            <div className="post-profile">S</div>

            <textarea
              className="light-text"
              placeholder="Share your progress, thoughts or a little win..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              maxLength={1000}
            />

            <button
              className="post-button btn"
              type="button"
              onClick={createPost}
              disabled={posting || !content.trim()}>
              <FiSend />
              <p>{posting ? "Posting..." : "Post"}</p>
            </button>
          </div>
        </div>

        <div className=" card community-sidebar">
          {/* Your Friends */}
          <div className="friends-card">
            <div className="sidebar-heading">
              <h3>Your Friends</h3>
            </div>

            <div className="friends-list">
              <div className="friend-item">
                <div className="friend-avatar">M</div>
                <p>Mia</p>
              </div>

              <div className="friend-item">
                <div className="friend-avatar">S</div>
                <p>Sana</p>
              </div>

              <div className="friend-item">
                <div className="friend-avatar">R</div>
                <p>Riya</p>
              </div>
            </div>

            <button className="more-friends btn1">+ 2 more friends v</button>
          </div>

          {/* Suggested Mates */}
          <div className="suggested-card">
            <div className="sidebar-heading">
              <h3>✨ Suggested Mates</h3>
            </div>

            <p className="suggested-subtitle">Find people to connect with ♡</p>

            <div className="suggested-list">
              <div className="suggested-item">
                <div className="suggested-avatar">🌷</div>

                <div className="suggested-info">
                  <h4>Aditi</h4>
                </div>

                <button className="connect-btn btn">Connect</button>
              </div>

              <div className="suggested-item">
                <div className="suggested-avatar">🐱</div>

                <div className="suggested-info">
                  <h4>Ananya</h4>
                </div>

                <button className="connect-btn btn">Connect</button>
              </div>

              <div className="suggested-item">
                <div className="suggested-avatar">🎀</div>

                <div className="suggested-info">
                  <h4>Diya</h4>
                </div>

                <button className="connect-btn btn">Connect</button>
              </div>
            </div>

            <div className="explore-mates">
              <a href="#" className="btn1">
                Explore more mates →
              </a>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
