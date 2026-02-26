// สร้างคอมโพเนนต์ Counter ที่ใช้ useState เพื่อจัดการกับ state ของ count และมีปุ่มสำหรับเพิ่มและลดค่า count
import { useState } from "react";

// Counter component is a simple React component that allows users to increment and decrement a count value. It uses the useState hook to manage the count state and provides two buttons for user interaction. The current count value is displayed in an h1 element, and the buttons call the increment and decrement functions to update the count accordingly.
export default function Counter() {

    // Initialize count state with a default value of 0
    const [count, setCount] = useState(0);
    function increment() {
        setCount(count + 1);
    }
    function decrement() {
        setCount(count - 1);
    }
    return (
        <div>
            <h1>Count value is: {count}</h1>

            <button onClick={increment}>increment</button>
            <button onClick={decrement}>decrement</button>
        </div>
    );
}