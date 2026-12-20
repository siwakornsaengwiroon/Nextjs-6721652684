import { products } from "../data/products";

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

  return (
    <section className="products-panel" id="products">
      <div className="intro">
        <div>
          <h2>สินค้าทั้งหมด</h2>
          <p>เลือกซื้อสินค้าจากร้านของเรา ทั้งหมด {products.length} รายการ</p>
        </div>
        <span className="preview-count">
          {limit
            ? `แสดง ${displayedProducts.length} จาก ${products.length} รายการ`
            : `แสดงสินค้าทั้งหมด ${products.length} รายการ`}
        </span>
      </div>

      <div className="products">
        {displayedProducts.map((product) => {
          const status = getStockStatus(product.quantity);

          return (
            <article className="product-card" key={product.id}>
              <div className="product-details">
                <div className="badges">
                  <span className="category-badge">{product.category}</span>
                  {product.price > 1000 && (
                    <span className="sale-badge">สินค้าราคาพิเศษ</span>
                  )}
                </div>
                <h3>{product.name}</h3>
                <p className="price">฿{product.price.toLocaleString("th-TH")}</p>
                <div className="stock-row">
                  <span>คงเหลือ {product.quantity} ชิ้น</span>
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
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
