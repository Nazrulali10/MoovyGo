import { useState } from "react";
import { useAppContext } from "../context/AppContext";

const Seat = ({ number, isAvailable,onSeatHold,onSeatRelease, isHeld }) => {
  const [isSelected, setIsSelected] = useState(false);
  const { setSelectedSeats } = useAppContext();
  const generateColour = () => {
    if (!isAvailable || isHeld) return "bg-red-400 dark:bg-red-600";
    if (isSelected) return "bg-yellow-200 ";
    return "bg-green-200 dark:bg-green-400";
  };
  // const handleClick = () => {
  //   if (!isAvailable) {
  //     return null;
  //   }

  //   setIsSelected(!isSelected);
  //   setSelectedSeats((prevSeats) => {
  //     if (isSelected) {
  //       return prevSeats.filter((seat) => seat !== number);
  //     } else {
  //       return [...prevSeats, number];
  //     }
  //   });
  //   onSeatHold(number);
  // };
    const handleClick = () => {
    if (!isAvailable || isHeld) {
      return;
    }

    const newSelectedState = !isSelected;

    setIsSelected(newSelectedState);

    setSelectedSeats((prevSeats) => {
      if (newSelectedState) {
        return [...prevSeats, number];
      }

      return prevSeats.filter((seat) => seat !== number);
    });

    if (newSelectedState) {
      onSeatHold(number);
    } else {
      onSeatRelease(number);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`md:h-5 md:w-4  md:p-4 p-1 flex items-center justify-center cursor-pointer rounded-md ${generateColour()}`}
    >
      <p className="text-xs md:text-sm">{number}</p>
    </div>
  );
};

export default Seat;
