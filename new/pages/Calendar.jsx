
import React from "react";

function Calendar({ tasks }) {

  const hasConflict = (task) => {
    return tasks.some((other) => {
      if (other.id === task.id) return false;

      return (
        task.startDate <= other.dueDate &&
        task.dueDate >= other.startDate
      );
    });
  };

  return (
    <div>
      <h2>Calendar & Deadlines</h2>

      {tasks.map((task) => (
        <div key={task.id}>
          <h3>{task.title}</h3>

          <p>Start: {task.startDate}</p>
          <p>Deadline: {task.dueDate}</p>

          {hasConflict(task) && (
            <p style={{ color: "red" }}>
              ⚠ Schedule Conflict!
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export default Calendar;
