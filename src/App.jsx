// ProductCategoryRow component ที่แสดงชื่อของหมวดหมู่ในตาราง
function ProductCategoryRow({ category }) {
  return (
    <tr>

      {/* // แสดงชื่อของหมวดหมู่ในตาราง โดยใช้ colSpan เพื่อให้ชื่อของหมวดหมู่แสดงอยู่ในคอลัมน์ที่กว้างขึ้น */}
      <th colSpan="2">
        {category}
      </th>
    </tr>
  );
}

// ProductRow component ที่แสดงข้อมูลของสินค้าในแต่ละแถวของตาราง
function ProductRow({ product }) {

  // ถ้าสินค้าไม่อยู่ในสต็อกจะแสดงชื่อเป็นสีแดง
  const name = product.stocked ? product.name :
    <span style={{ color: 'red' }}>
      {product.name}
    </span>;

// แสดงชื่อของสินค้าและราคาของสินค้าในแต่ละแถวของตาราง โดยถ้าสินค้าไม่อยู่ในสต็อกจะแสดงชื่อเป็นสีแดง
  return (
    <tr>
      <td>{name}</td>
      <td>{product.price}</td>
    </tr>
  );
}

// ProductTable component ที่ประกอบด้วยแถวของหมวดหมู่และแถวของสินค้าในตาราง
function ProductTable({ products }) {
  const rows = [];
  let lastCategory = null; // ตัวแปรสำหรับเก็บหมวดหมู่ล่าสุดที่ถูกเพิ่มเข้าไปในตาราง

  // วนลูปผ่านข้อมูลสินค้าและสร้างแถวของหมวดหมู่และแถวของสินค้าในตาราง
  products.forEach((product) => { // วนลูปผ่านข้อมูลสินค้าและสร้างแถวของหมวดหมู่และแถวของสินค้าในตาราง
    if (product.category !== lastCategory) { // ถ้าหมวดหมู่ของสินค้าปัจจุบันไม่เท่ากับหมวดหมู่ล่าสุดที่ถูกเพิ่มเข้าไปในตาราง จะเพิ่มแถวของหมวดหมู่ใหม่เข้าไปในตาราง
      rows.push( // เพิ่มแถวของหมวดหมู่ใหม่เข้าไปในตาราง โดยส่งชื่อของหมวดหมู่เป็น props ให้กับ ProductCategoryRow component
        <ProductCategoryRow
          category={product.category} // ส่งชื่อของหมวดหมู่เป็น props ให้กับ ProductCategoryRow component
          key={product.category} /> // ใช้ชื่อของหมวดหมู่เป็น key สำหรับแถวของหมวดหมู่ในตาราง
      );
    }

    // เพิ่มแถวของสินค้าในตาราง โดยส่งข้อมูลของสินค้าเป็น props ให้กับ ProductRow component
    rows.push(
      <ProductRow
        product={product}
        key={product.name} />
    );
    lastCategory = product.category;
  });

  // แสดงตารางที่ประกอบด้วยแถวของหมวดหมู่และแถวของสินค้า
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

// SearchBar component ที่ประกอบด้วย input สำหรับค้นหาและ checkbox สำหรับกรองสินค้าในสต็อก
function SearchBar() {
  return (
    <form>
      <input type="text" placeholder="Search..." />
      <label>
        <input type="checkbox" />
        {' '}
        Only show products in stock
      </label>
    </form>
  );
}

// FilterableProductTable component ที่ประกอบด้วย SearchBar และ ProductTable
function FilterableProductTable({ products }) {
  return (
    <div>
      <SearchBar />
      <ProductTable products={products} />
    </div>
  );
}

// ตัวอย่างข้อมูลสินค้าในรูปแบบของ array ของ object ที่มี category, price, stocked และ name
const PRODUCTS = [
  {category: "Fruits", price: "$1", stocked: true, name: "Apple"},
  {category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit"},
  {category: "Fruits", price: "$2", stocked: false, name: "Passionfruit"},
  {category: "Vegetables", price: "$2", stocked: true, name: "Spinach"},
  {category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin"},
  {category: "Vegetables", price: "$1", stocked: true, name: "Peas"}
];

// เรียกใช้ FilterableProductTable component และส่ง PRODUCTS เป็น props
export default function App() {
  return <FilterableProductTable products={PRODUCTS} />;
}
