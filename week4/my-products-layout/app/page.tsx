import { products } from "./data/products";

function getStockStatus(quantity: number) {
  if (quantity >= 5) {
    return "มีสินค้าเพียงพอ";
  } else if (quantity >= 3) {
    return "เหลือน้อย";
  } else {
    return "ใกล้หมด";
  }
}

export default function Home() {
  const featuredProducts = products.slice(0, 6);

  return (
    <section className="home-products" id="products">
      <div className="home-heading">
        <div>
          <h1>สินค้าของเรา</h1>
          <p>เลือกชมสินค้าที่น่าสนใจจาก M shop</p>
        </div>
        <span>แสดง 6 จาก {products.length} รายการ</span>
      </div>

      <div className="featured-grid">
        {featuredProducts.map((product) => {
          const status = getStockStatus(product.quantity);

          return (
            <article className="featured-card" key={product.id}>
              <div className="featured-card-top">
                <span className="category-label">{product.category}</span>
                {product.price > 1000 && (
                  <span className="sale-badge">สินค้าราคาถูก</span>
                )}
              </div>
              <h2>{product.name}</h2>
              <p className="featured-price">฿{product.price.toLocaleString("th-TH")}</p>
              <div className="featured-stock">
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
            </article>
          );
        })}
      </div>
    </section>
  );
}
