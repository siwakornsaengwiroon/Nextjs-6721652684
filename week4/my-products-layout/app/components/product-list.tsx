import { products } from "../data/products";

const formatPrice = (price: number) => `฿${price.toLocaleString("th-TH")}`;

function getStockStatus(quantity: number) {
  if (quantity >= 5) {
    return "มีสินค้าเพียงพอ";
  } else if (quantity >= 3) {
    return "เหลือน้อย";
  } else {
    return "ใกล้หมด";
  }
}

export default function ProductList({ limit }: { limit?: number }) {
  const displayedProducts = limit ? products.slice(0, limit) : products;
  const totalValue = products.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  return (
    <section className="products-page" id="products">
      <header className="page-heading">
        <h1>รายการสินค้า</h1>
        <p>ข้อมูลสินค้าในคลัง</p>
      </header>

      <section className="products-summary" aria-label="สรุปสินค้า">
        <article className="summary-card">
          <div>
            <p>สินค้าทั้งหมด</p>
            <strong>{products.length.toLocaleString("th-TH")}</strong>
            <small>รายการ</small>
          </div>
        </article>
        <article className="summary-card">
          <div>
            <p>มูลค่ารวมในคลัง</p>
            <strong>{formatPrice(totalValue)}</strong>
            <small>คำนวณจากราคา × จำนวน</small>
          </div>
        </article>
      </section>

      <div className="products-table-wrap">
        <div className="table-title">
          <h2>สินค้าทุกรายการ</h2>
          <span>
            แสดง {displayedProducts.length.toLocaleString("th-TH")} จาก {products.length.toLocaleString("th-TH")} รายการ
          </span>
        </div>
        <table className="products-table">
          <thead>
            <tr>
              <th scope="col">ชื่อสินค้า</th>
              <th scope="col">หมวดหมู่</th>
              <th scope="col">ราคา</th>
              <th scope="col">จำนวน</th>
              <th scope="col">สถานะสินค้า</th>
              <th scope="col">ป้ายราคา</th>
            </tr>
          </thead>
          <tbody>
            {displayedProducts.map((product) => {
              const status = getStockStatus(product.quantity);

              return (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td><span className="category-label">{product.category}</span></td>
                  <td>{formatPrice(product.price)}</td>
                  <td>{product.quantity.toLocaleString("th-TH")}</td>
                  <td>
                    <span
                      className={`stock-status ${
                        product.quantity >= 5
                          ? "enough-stock"
                          : product.quantity >= 3
                            ? "few-stock"
                            : "low-stock"
                      }`}
                    >
                      {status}
                    </span>
                  </td>
                  <td>
                    {product.price > 1000 && (
                      <span className="sale-badge">สินค้าราคาถูก</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
