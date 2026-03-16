import React from "react";

const TaskStatus = () => {
    return (
        <div
            style={{
                width: "480px",
                height: "40px",
                display: "flex",
                justifyContent: "space-evenly",
            }}
        >
            <div
                style={{
                    width: "160px",
                    backgroundColor: "#FDCEDF",
                    display: 'flex',
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                1
            </div>
            <div
                style={{
                    width: "160px",
                    backgroundColor: "white",
                    display: 'flex',
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                2
            </div>
            <div
                style={{
                    width: "160px",
                    backgroundColor: "#FDCEDF",
                    display: 'flex',
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                3
            </div>
        </div>
    );
};

export default TaskStatus;
