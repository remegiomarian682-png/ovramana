
import React from "react";

function Deadline({ tasks }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = tasks
    .filter((task) => {
      const deadline = new Date(
        task.dueDate + "T00:00:00"
      );

      const daysLeft =
        (deadline - today) / (1000 * 60 * 60 * 24);

      return daysLeft >= 0 && daysLeft <= 7;
    })
    .sort((a, b) =>
      a.dueDate.localeCompare(b.dueDate)
    );

  return (
    <div>
      <h2>Upcoming Deadlines</h2>

      {upcoming.map((task) => (
        <div key={task.id}>
          <strong>{task.title}</strong>
          <p>Due: {task.dueDate}</p>
        </div>
      ))}

      {upcoming.length === 0 && (
        <p>No upcoming deadlines.</p>
      )}
    </div>
  );
}

export default UpcomingDeadlines;
