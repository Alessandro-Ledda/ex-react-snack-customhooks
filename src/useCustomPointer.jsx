import { useState, useEffect } from "react";

function useCustomPointer(component) {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handlemouseMove = event => {
            setPosition({ x: event.clientX, y: event.clientY });
        }
        document.addEventListener("mousemove", handlemouseMove);
    }, []);

    return (
        <div
            style={{
                position: "fixed",
                top: position.y,
                left: position.x,
                // transform: "translate(-50px, -50px)",
                cursor: "none"
            }}

        >
            {component}

        </div>
    )
}

export default useCustomPointer;