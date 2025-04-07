import React, { useState } from "react";

const years = Array.from({ length: 16 }, (_, i) => 2010 + i);
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const CheckInOutHistory = () => {
  const currentDate = new Date();
  const [year, setYear] = useState(currentDate.getFullYear());
  const [month, setMonth] = useState(currentDate.getMonth() + 1);
  return (
    <div className=" flex justify-between items-center px-3 py-2">
      <div>
        <p>Check In/Out History</p>
      </div>
      <div>
        <select
          name=""
          id=""
          className="border border-green-300 px-4 py-1 rounded-md mr-2"
        >
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>

        <select
          name=""
          id=""
          className="border border-green-300 px-4 py-1 rounded-md mr-2"
        >
          {months.map((month, index) => (
            <option key={index} value={index + 1}>
              {month}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default CheckInOutHistory;
