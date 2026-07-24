function ClassCard({ classItem, onBook }) {
  return (
    <div>
      <h2>{classItem.name}</h2>
      <p>Trainer: {classItem.trainer}</p>
      <p>Available Slots: {classItem.slots}</p>

      {classItem.slots > 0 ? (
        <button onClick={() => onBook(classItem.id)}>
          Book
        </button>
      ) : (
        <p>Fully Booked</p>
      )}
    </div>
  );
}

export default ClassCard;