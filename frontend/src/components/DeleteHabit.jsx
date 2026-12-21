import Modal from "./Modal.jsx";
import "./DeleteHabit.css";
export default function DeleteHabit({ habit, onCancel, onConfirm }) {
  return (
    <Modal onClose={onCancel}>
      <div className="delete-modal-overlay">
        <div className="delete-modal">
          <div className="delete-modal-icon">🗑️</div>
          <h2>Delete Habit?</h2>

          <p>
            Are you sure you want to delete
            <strong> {habit.title}</strong>? This action cannot be undone.
          </p>

          <div className="delete-modal-actions">
            <button className="cancel-delete" onClick={onCancel}>
              Cancel
            </button>

            <button className="confirm-delete" onClick={onConfirm}>
              Yes, Delete
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
