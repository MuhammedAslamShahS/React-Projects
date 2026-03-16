import React from "react";
const TaskList = () => {
    return (
        <div
            style={{
                height: "80px",
                background: "white",
                display: "flex",
                alignContent: "center",
                justifyContent: "space-between",
                padding: "25px 20px",
                fontSize: "24px",
                border: "0.5px solid gray",
                margin: '5px',
                backgroundColor: "#F8E8EE"
            }}
        >
            <div
                className="leftSection"
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px" }}
            >
                <input
                    type="checkbox"
                    style={{
                        height: "35px",
                        width: "35px",
                        cursor: "pointer",
                    }}
                />
                <p style={{ fontSize: "24px" }}>haiiibsdfb</p>
            </div>

            <div className="rightSection">
                <ul style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
                    <li
                        style={{
                            width: "120px",
                            height: "35px",
                            backgroundColor: "#fff",
                            listStyle: "none",
                            borderRadius: "8px",
                            textAlign: "center",
                            cursor: "pointer",
                        }}
                    >
                        Edit
                    </li>
                    <li
                        style={{
                            width: "120px",
                            height: "35px",
                            backgroundColor: "#fff",
                            listStyle: "none",
                            borderRadius: "8px",
                            textAlign: "center",
                            cursor: "pointer",
                        }}
                    >
                        Delete
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default TaskList;
