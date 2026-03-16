import React from "react";
import TaskInput from "../components/TaskInput";
import TaskStatus from "../components/TaskStatus";
import TaskList from "../components/TaskList";
import TaskListContainer from "../components/TaskListContainer";

const Home = () => {
    return (
        <div
            style={{
                maxWidth: "100%",
                height: "95vh",
                backgroundColor: "#faf5f7",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "20px",
                paddingTop: "30px",
            }}
        >
            <TaskInput />
            <TaskStatus />
            <TaskListContainer/>
        </div>
    );
};

export default Home;
