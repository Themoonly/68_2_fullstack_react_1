import Contact from "./assets/Contact";
import Hello from "./assets/Hello";
import Counter from "./assets/Counter";

function App() {

  //  สร้างข้อมูลสำหรับ Hello component ในรูปแบบของ array ของ object ที่มี name และ message
    const helloData = [
        {name: "Teerayut", message: "Hello World"},
        {name: "Manasawee", message: "Hello...."},
    ];


    return (
        <div>
          <Counter />
            {helloData.map((data, index) => (
              // ใช้ key เป็น index และส่ง name กับ message เป็น props ให้กับ Hello component
                <Hello key={index} name={data.name} message={data.message} />
            ))}

            <Contact email="gg@gmail.com" phone="06522233152" />
        </div>
    );
}

export default App;