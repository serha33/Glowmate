import CreateHabit from "../components/CreateHabit.jsx";
import { useState, useEffect } from "react";
import Dither from "../components/Dither.jsx";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { FcTodoList } from "react-icons/fc";
import { MdOutlineDelete } from "react-icons/md";
import "./Habits.css";
const categoryIcons = {
  Fitness: "💪",
  Learning: "📚",
  Diet: "🍎",
  Wellness: "🌸",
  Career: "🎯",
  Health: "❤️",
  Others: "✨",
};

export default function Habits() {
  const [showModal, setShowModal] = useState(false);
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const fetchHabits = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/habits", {
        method: "GET",
        credentials: "include",
      });
      const data = await response.json();
      if (response.ok) {
        setHabits(data.habits);
      } else {
        setError("Error loading the habits!");
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchHabits();
  }, []);
  const today = new Date();
  const day = today.getDay();
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const todayName = days[day];
  const todayHabits = habits.filter((habit) => {
    if (habit.scheduledDays.length === 0) {
      return new Date(habit.createdAt).toDateString() === today.toDateString();
    }

    return habit.scheduledDays.includes(todayName);
  });
  return (
    <div className="habits-page">
      {showModal && <CreateHabit onClose={() => setShowModal(false)} />}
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
      <div className=" card habits-layout">
        <div className="habits-content">
          <div className="habits-header">
            <h2>
              Habits <FcTodoList />
            </h2>
            <button className="add-habits" onClick={() => setShowModal(true)}>
              + Add New Habit
            </button>
          </div>
          <div className="habit-bars ">
            {loading ? (
              <p>Loading habits...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : habits.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🌱</div>
                <h2>No habits yet!</h2>
                <p>
                  Today is a fresh start. Create your first habit and begin your
                  glow-up journey.
                </p>
                <button onClick={() => setShowModal(true)}>
                  + Create Your First Habit
                </button>
              </div>
            ) : (
              habits.map((habit) => (
                <div className="bar card" key={habit._id}>
                  <div className="habit-left">
                    <div className="icon">
                      {categoryIcons[habit.type] || "✨"}
                    </div>
                    <div className="habit-info">
                      <h2>{habit.title}</h2>
                      <span
                        className={`glow-up-type ${habit.type.toLowerCase()}`}>
                        {habit.type}
                      </span>
                    </div>
                  </div>
                  <div className="habit-middle">
                    <p className="light-text">
                      {habit.scheduledDays.length} days/week
                    </p>
                    <div className="habit-days">
                      {todayHabits.map((day) => (
                        <div className="day" key={day}>
                          <p>{day}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="habit-right">
                    <input type="checkbox" className="custom-checkbox" />
                    <button className="edit">Edit</button>
                    <button className="delete">
                      <MdOutlineDelete />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="card todays-overview">
          <div className="overview-header">
            <h2>Today's Overview</h2>
            <span>📊</span>
          </div>

          <div className="overview-progress">
            <div className="overview-progress-info">
              <p>Daily progress</p>
              <h2>60%</h2>
            </div>

            <div className="overview-progress-bar">
              <div className="overview-progress-fill"></div>
            </div>
            <span>You're doing great! Keep going 🌱</span>
          </div>

          <div className="overview-stats">
            <div className="overview-stat completed-stat">
              <div className="stat-icon">✅</div>
              <div className="stat-info">
                <h3>3</h3>
                <p>Completed</p>
              </div>
            </div>

            <div className="overview-stat remaining-stat">
              <div className="stat-icon">⏳</div>
              <div className="stat-info">
                <h3>2</h3>
                <p>Remaining</p>
              </div>
            </div>

            <div className="overview-stat total-stat">
              <div className="stat-icon">🌿</div>
              <div className="stat-info">
                <h3>5</h3>
                <p>Total habits</p>
              </div>
            </div>
          </div>

          <div className="overview-message">
            <span>🌱</span>
            <div className="stat-info">
              <h4>Small steps matter!</h4>
              <p>Every habit you complete brings you closer to your goals.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
