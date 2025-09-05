import React, { useEffect, useState } from "react";
import ProductItem, { Product } from "./ProductItem";

type SortType = "default" | "price-asc" | "price-desc" | "discount-desc";

const PRODUCTS_PER_PAGE = 5;

export default function ListProduct() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [sort, setSort] = useState<SortType>("default");
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      })
      .catch(() => {
        setError("Lỗi khi tải dữ liệu sản phẩm");
        setLoading(false);
      });
  }, []);

  const sortedProducts = React.useMemo(() => {
    let arr = [...products];
    if (sort === "price-asc") {
      arr.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      arr.sort((a, b) => b.price - a.price);
    } else if (sort === "discount-desc") {
      arr.sort((a, b) => b.discountPercentage - a.discountPercentage);
    }
    return arr;
  }, [products, sort]);

  // Pagination logic
  const totalPages = Math.ceil(sortedProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = sortedProducts.slice(
    (page - 1) * PRODUCTS_PER_PAGE,
    page * PRODUCTS_PER_PAGE
  );

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  // Reset page to 1 when sort changes or products change
  React.useEffect(() => {
    setPage(1);
  }, [sort, products]);

  if (loading)
    return (
      <div style={{ textAlign: "center", marginTop: 40 }}>
        Đang tải sản phẩm...
      </div>
    );
  if (error)
    return <div style={{ textAlign: "center", marginTop: 40 }}>{error}</div>;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
        background: "#fafbfc",
        padding: "32px 0",
      }}
    >
      <h2 style={{ textAlign: "center" }}>Danh sách sản phẩm</h2>
      <div style={{ marginBottom: 16, textAlign: "center" }}>
        <label>
          Hiển thị sắp xếp theo:&nbsp;
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortType)}
            style={{ padding: 4, borderRadius: 4 }}
          >
            <option value="default">Mặc định</option>
            <option value="price-asc">Giá thấp đến cao</option>
            <option value="price-desc">Giá cao đến thấp</option>
            <option value="discount-desc">Giảm giá nhiều</option>
          </select>
        </label>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            justifyContent: "center",
            maxWidth: 1200,
          }}
        >
          {paginatedProducts.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </div>
      </div>
      {/* Pagination */}
      <div
        style={{
          margin: "32px 0 0 0",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
          style={{
            padding: "6px 12px",
            marginRight: 8,
            borderRadius: 4,
            border: "1px solid #ccc",
            background: page === 1 ? "#eee" : "#fff",
            cursor: page === 1 ? "not-allowed" : "pointer",
          }}
        >
          &lt;
        </button>
        {Array.from({ length: totalPages }, (_, idx) => (
          <button
            key={idx + 1}
            onClick={() => handlePageChange(idx + 1)}
            style={{
              padding: "6px 12px",
              marginRight: 4,
              borderRadius: 4,
              border: "1px solid #ccc",
              background: page === idx + 1 ? "#1976d2" : "#fff",
              color: page === idx + 1 ? "#fff" : "#333",
              fontWeight: page === idx + 1 ? 600 : 400,
              cursor: "pointer",
            }}
          >
            {idx + 1}
          </button>
        ))}
        <button
          onClick={() => handlePageChange(page + 1)}
          disabled={page === totalPages}
          style={{
            padding: "6px 12px",
            marginLeft: 8,
            borderRadius: 4,
            border: "1px solid #ccc",
            background: page === totalPages ? "#eee" : "#fff",
            cursor: page === totalPages ? "not-allowed" : "pointer",
          }}
        >
          &gt;
        </button>
      </div>
    </div>
  );
}
