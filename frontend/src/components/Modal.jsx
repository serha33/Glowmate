import "./Modal.css";
export default function Modal({ children, onClose }) {
  return (
    <div className="full-screen" onClick={onClose}>
      <div className="modal card" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={onClose}>
          ×
        </button>
        {children}
      </div>
    </div>
  );
}
