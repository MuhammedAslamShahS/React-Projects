import React from "react";

const TaskInput = () => {
    return (
        <div
            style={{
                width: "900px",
                marginTop: "60px",
                height: "80px",
                display: "flex",
                gap: "10px",
                padding: "20px",
                backgroundColor: "#fff",
                borderRadius: "8px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                alignItems: "center",
                justifyContent: "space-between",
            }}
        >
            <input type="text" style={{
              width: "720px",
              height: "50px"

            }} />
            <button style={{
              width: "120px",
              height: "50px",
              backgroundColor: "#FDCEDF"
            }}>Add Task</button>
            
        </div>

    );
};

export default TaskInput;
