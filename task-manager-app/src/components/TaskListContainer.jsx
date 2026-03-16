import React from "react";
import TaskList from "./TaskList";

const TaskListContainer = () => {
    return (
        <div className="task-list-container" style={{
          width: "900px",
          height: "450px",
          backgroundColor: "#fff",
          overflow: "auto",
          
        }}>
          <TaskList/>
          <TaskList/>
          <TaskList/>
          <TaskList/>
          <TaskList/>
          <TaskList/>
          <TaskList/>
          <TaskList/>
            
        </div>
    );
};

export default TaskListContainer;
