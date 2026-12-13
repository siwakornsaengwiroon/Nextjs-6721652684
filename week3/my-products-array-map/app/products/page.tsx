import { products } from "@/app/data/products";

const formatPrice = (price: number) =>
  `฿${price.toLocaleString("th-TH")}`;

export default function ProductsPage() {
  const totalValue = products.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  return (
    <main className="products-page">
      <header className="page-heading">
        <h1>รายการสินค้า</h1>
        <p className="products-intro">ข้อมูลสินค้าในคลัง</p>
      </header>

      <section className="products-summary" aria-label="สรุปสินค้า">
        <article className="summary-card item-count">
          <span className="summary-mark">#</span>
          <div>
            <p>สินค้าทั้งหมด</p>
            <strong>{products.length.toLocaleString("th-TH")}</strong>
            <small>รายการ</small>
          </div>
        </article>
        <article className="summary-card inventory-value">
          <span className="summary-mark">฿</span>
          <div>
            <p>มูลค่ารวม</p>
            <strong>{formatPrice(totalValue)}</strong>
            <small>คำนวณจากราคา × จำนวน</small>
          </div>
        </article>
      </section>

      <div className="products-table-wrap">
        <div className="table-title">
          <h2>สินค้าทุกรายการ</h2>
          <span>แสดง {products.length.toLocaleString("th-TH")} รายการ</span>
        </div>
        <table className="products-table">
          <thead>
            <tr>
              <th scope="col">ชื่อสินค้า</th>
              <th scope="col">หมวดหมู่</th>
              <th scope="col">ราคา</th>
              <th scope="col">จำนวน</th>
              <th scope="col">ราคารวม</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td><span className="category-label">{product.category}</span></td>
                <td>{formatPrice(product.price)}</td>
                <td>{product.quantity.toLocaleString("th-TH")}</td>
                <td className="line-total">{formatPrice(product.price * product.quantity)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={4}>มูลค่ารวมทั้งหมด</td>
              <td>{formatPrice(totalValue)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </main>
  );
}
