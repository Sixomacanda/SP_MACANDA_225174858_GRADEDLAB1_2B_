import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ClassList from "./components/ClassList";
import './App.css'

function App() {
  const [classes, setClasses] = useState([
    {
      id: 1,
      name: "Yoga",
      trainer: "Sixolile",
      slots: 5,
    },
    {
      id: 2,
      name: "Zumba",
      trainer: "Cebo",
      slots: 3,
    },
    {
      id: 3,
      name: "Boxing",
      trainer: "Mahle",
      slots: 2,
    },
  ]);

  const handleBooking = (id) => {
    setClasses(
      classes.map((item) =>
        item.id === id && item.slots > 0
          ? { ...item, slots: item.slots - 1 }
          : item
      )
    );
  };

  useEffect(() => {
    console.log("Class bookings updated.");
  }, [classes]);

  return (
    <>
      <Header />
      <ClassList classes={classes} onBook={handleBooking} />
      <Footer />
    </>
  );
}

export default App;