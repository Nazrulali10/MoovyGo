

export const generateSeats = () => {
  const rows = 'ABCDEFGHIJ'.split('');
  const seatsPerRow = 8;
  const seats = [];

  rows.forEach((row) => {
    for (let i = 1; i <= seatsPerRow; i++) {
      seats.push({
        number: `${row}${i}`,
        isAvailable: true
      });
    }
  });

  return seats;
};

export const generateDate = ( date ) => {
const generatedDate = new Date(date).toLocaleDateString()
return generatedDate;
};




