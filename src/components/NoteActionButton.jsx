function NoteActionButton({ variant, onClick, dataTestId, children }) {
  const className = variant === 'delete'
    ? "note-item__delete-button"
    : "note-item__archive-button"
  return (
    <button
      className={className}
      type="button"
      onClick={onClick}
      data-testid={dataTestId}
    >
      {children}
    </button>
  );
}

export default NoteActionButton;