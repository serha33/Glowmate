import "./CreateHabit.css";
import { useState } from "react";
import Modal from "./Modal.jsx";
export default function CreateHabit({ onClose, onCreated, habit }) {
  const [title, setTitle] = useState(habit?.title || "");
  const [type, setType] = useState(habit?.type || "");
  const [scheduledDays, setScheduledDays] = useState(
    habit?.scheduledDays || [],
  );
  const [errors, setErrors] = useState({});
  const habitData = {
    title,
    type,
    scheduledDays,
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Please enter a habit name.";
    }

    if (!type) {
      newErrors.type = "Please select a category.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    const url = habit
      ? `http://localhost:5000/api/habits/${habit._id}`
      : "http://localhost:5000/api/habits/create";
    const method = habit ? "PUT" : "POST";
    try {
      const response = await fetch(url, {
        method: method,
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(habitData),
      });

      if (response.ok) {
        console.log("Habit created successfully!");
        setTitle("");
        setType("");
        setScheduledDays([]);
        await onCreated();
        onClose();
      } else {
        const data = await response.json();
        console.log(data.message);
      }
    } catch (error) {
      console.log("Server error:", error);
    }
  };
  return (
    <Modal onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="title">Habit Name</label>
        {errors.title && <p className="error-message">{errors.title}</p>}
        <input
          type="text"
          id="title"
          placeholder="e.g. Read for 20 minutes"
          value={title}
          onChange={(e) => setTitle(e.target.value)}></input>
        <label htmlFor="type">Category</label>
        {errors.type && <p className="error-message">{errors.type}</p>}
        <select
          id="type"
          value={type}
          onChange={(e) => setType(e.target.value)}>
          <option value="" disabled hidden>
            Choose a category
          </option>
          <option value="Fitness">Fitness</option>
          <option value="Learning">Learning</option>
          <option value="Diet">Diet</option>
          <option value="Wellness">Wellness</option>
          <option value="Career">Career</option>
          <option value="Health">Health</option>
          <option value="Others">Others</option>
        </select>
        <label htmlFor="scheduledDays">Repeat</label>
        <div className="scheduled-days">
          <label>
            <input
              type="checkbox"
              value="Monday"
              checked={scheduledDays.includes("Monday")}
              onChange={(e) => {
                const day = e.target.value;
                if (e.target.checked) {
                  setScheduledDays([...scheduledDays, day]);
                } else {
                  setScheduledDays(scheduledDays.filter((d) => d !== day));
                }
              }}
            />
            Monday
          </label>
          <label>
            <input
              type="checkbox"
              value="Tuesday"
              checked={scheduledDays.includes("Tuesday")}
              onChange={(e) => {
                const day = e.target.value;
                if (e.target.checked) {
                  setScheduledDays([...scheduledDays, day]);
                } else {
                  setScheduledDays(scheduledDays.filter((d) => d !== day));
                }
              }}
            />
            Tuesday
          </label>
          <label>
            <input
              type="checkbox"
              value="Wednesday"
              checked={scheduledDays.includes("Wednesday")}
              onChange={(e) => {
                const day = e.target.value;
                if (e.target.checked) {
                  setScheduledDays([...scheduledDays, day]);
                } else {
                  setScheduledDays(scheduledDays.filter((d) => d !== day));
                }
              }}
            />
            Wednesday
          </label>
          <label>
            <input
              type="checkbox"
              value="Thursday"
              checked={scheduledDays.includes("Thursday")}
              onChange={(e) => {
                const day = e.target.value;
                if (e.target.checked) {
                  setScheduledDays([...scheduledDays, day]);
                } else {
                  setScheduledDays(scheduledDays.filter((d) => d !== day));
                }
              }}
            />
            Thrusday
          </label>
          <label>
            <input
              type="checkbox"
              value="Friday"
              checked={scheduledDays.includes("Friday")}
              onChange={(e) => {
                const day = e.target.value;
                if (e.target.checked) {
                  setScheduledDays([...scheduledDays, day]);
                } else {
                  setScheduledDays(scheduledDays.filter((d) => d !== day));
                }
              }}
            />
            Friday
          </label>
          <label>
            <input
              type="checkbox"
              value="Saturday"
              checked={scheduledDays.includes("Saturday")}
              onChange={(e) => {
                const day = e.target.value;
                if (e.target.checked) {
                  setScheduledDays([...scheduledDays, day]);
                } else {
                  setScheduledDays(scheduledDays.filter((d) => d !== day));
                }
              }}
            />
            Saturday
          </label>
          <label>
            <input
              type="checkbox"
              value="Sunday"
              checked={scheduledDays.includes("Sunday")}
              onChange={(e) => {
                const day = e.target.value;
                if (e.target.checked) {
                  setScheduledDays([...scheduledDays, day]);
                } else {
                  setScheduledDays(scheduledDays.filter((d) => d !== day));
                }
              }}
            />
            Sunday
          </label>
        </div>
        <button type="submit" className="button">
          {habit ? "Save Changes" : "Create Habit"}
        </button>
      </form>
    </Modal>
  );
}
