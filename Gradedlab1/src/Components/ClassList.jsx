import ClassCard from "./ClassCard";

function ClassList({ classes, onBook }) {
  return (
    <>
      {classes.map((item) => (
        <ClassCard
          key={item.id}
          classItem={item}
          onBook={onBook}
        />
      ))}
    </>
  );
}

export default ClassList;