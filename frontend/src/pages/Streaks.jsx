import Dither from "../components/Dither";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import StreakCalendar from "../components/StreakCalendar.jsx";
import { FaFire } from "react-icons/fa6";
import "./Streaks.css";
export default function Streaks() {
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
  const getCompletedDates = () => {
    const dates = habits.flatMap((habit) =>
      habit.completedDates.map((date) =>
        new Date(date).toISOString().slice(0, 10),
      ),
    );
    const uniqueDates = Array.from(new Set(dates));
    return uniqueDates;
  };
  console.log(getCompletedDates());
  const getCurrentStreak = () => {
    const completedDates = getCompletedDates();
    const completedSet = new Set(completedDates);
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayString = yesterday.toISOString().slice(0, 10);
    let currentDate = completedSet.has(today) ? today : yesterdayString;
    let streak = 0;
    while (completedSet.has(currentDate)) {
      streak += 1;
      const previousDay = new Date(currentDate);
      previousDay.setUTCDate(previousDay.getUTCDate() - 1);
      currentDate = previousDay.toISOString().slice(0, 10);
    }

    return streak;
  };
  const getLongestStreak = () => {
    const completedDates = getCompletedDates().sort();
    let currentStreak = 1;
    let longestStreak = 1;
    for (let i = 1; i < completedDates.length; i++) {
      const previousDate = new Date(completedDates[i - 1]);
      previousDate.setUTCDate(previousDate.getUTCDate() + 1);

      if (previousDate.toISOString().slice(0, 10) === completedDates[i]) {
        currentStreak++;
      } else {
        currentStreak = 1;
      }

      longestStreak = Math.max(longestStreak, currentStreak);
    }

    return completedDates.length === 0 ? 0 : longestStreak;
  };
  const getTotalGlowUps = () => {
    return habits.reduce(
      (total, habit) => total + habit.completedDates.length,
      0,
    );
  };
  const getActiveDays = () => {
    return getCompletedDates().length;
  };
  const getWeeklyProgress = (habit) => {
    const today = new Date();
    const day = today.getUTCDay();

    const daysSinceMonday = day === 0 ? 6 : day - 1;

    const weekStart = new Date(
      Date.UTC(
        today.getUTCFullYear(),
        today.getUTCMonth(),
        today.getUTCDate() - daysSinceMonday,
      ),
    );

    const completedThisWeek = habit.completedDates.filter(
      (date) => new Date(date) >= weekStart,
    ).length;

    return {
      completed: completedThisWeek,
      target: habit.scheduledDays.length,
    };
  };
  const getHabitStreak = (habit) => {
    const completedDates = habit.completedDates.map((date) =>
      new Date(date).toISOString().slice(0, 10),
    );

    const completedSet = new Set(completedDates);

    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(today);
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);

    let currentDate = completedSet.has(today)
      ? today
      : yesterday.toISOString().slice(0, 10);

    let streak = 0;

    while (completedSet.has(currentDate)) {
      streak++;

      const previousDay = new Date(currentDate);
      previousDay.setUTCDate(previousDay.getUTCDate() - 1);

      currentDate = previousDay.toISOString().slice(0, 10);
    }

    return streak;
  };
  return (
    <div className="streaks-page">
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="fire-gradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ffcc00" /> {/* Yellow at bottom */}
            <stop offset="100%" stopColor="#ff4500" /> {/* Orange at top */}
          </linearGradient>
          <linearGradient
            id="trophy-gradient"
            x1="0%"
            y1="100%"
            x2="0%"
            y2="0%"></linearGradient>
        </defs>
      </svg>
      <div className="bg-animation">
        <Dither
          waveColor={[0.95, 0.9, 0.82]}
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
      <div className="streaks-layout">
        <div className="streaks-content">
          <div className="card current-streak">
            <div className="current-header">
              <h2>Current Streak</h2>
              <span className="number">
                {getCurrentStreak()} {getCurrentStreak() === 1 ? "Day" : "Days"}
                <FaFire className="fire-emoji" fill="url(#fire-gradient)" />
              </span>
            </div>
            <div className="current-message">
              <p>
                <FaFire className="fire-emoji" fill="url(#fire-gradient)" />{" "}
                Complete at least{" "}
                <span className="text-highlight">1 habit </span>a day to start
                and maintain your daily streak. Every day you show up, your
                streak grows!
              </p>
            </div>
          </div>
          <div className="statistics">
            <div className="card row longest-streak">
              <div className="icon">🏆</div>
              <div className="details">
                <span>Longest Streak</span>
                <h2>
                  {getLongestStreak()}{" "}
                  {getLongestStreak() === 1 ? "Day" : "Days"}
                </h2>
              </div>
            </div>
            <div className="card row total-glowups">
              <div className="icon">🌸</div>
              <div className="details">
                <span>Total Glow-ups</span>
                <h2>{getTotalGlowUps()}</h2>
              </div>
            </div>
            <div className="card row active-days">
              <div className="icon">📅</div>
              <div className="details">
                <span>Active Days</span>
                <h2>
                  {getActiveDays()} {getActiveDays() === 1 ? "Day" : "Days"}
                </h2>
              </div>
            </div>
          </div>
          {loading ? (
            <p>Loading your streaks...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <StreakCalendar completedDates={getCompletedDates()} />
          )}
        </div>
        <div className="card active-habits">
          <h2>Active habits</h2>
          {[...habits]
            .sort((a, b) => getHabitStreak(b) - getHabitStreak(a))
            .slice(0, 4)
            .map((habit) => {
              const progress = getWeeklyProgress(habit);

              return (
                <div className="habits-streaks" key={habit._id}>
                  <div className="details">
                    <div className="heading">
                      <h2>{habit.title}</h2>
                      <span>
                        {getHabitStreak(habit)}
                        <FaFire
                          className="fire-emoji"
                          fill="url(#fire-gradient)"
                        />
                      </span>
                    </div>
                  </div>

                  <div className="weekly-info">
                    <p>Weekly Progress</p>
                    <span>
                      {progress.completed}/{progress.target}
                    </span>
                  </div>

                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${progress.target ? (progress.completed / progress.target) * 100 : 0}%`,
                      }}></div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      <Footer />
    </div>
  );
}
