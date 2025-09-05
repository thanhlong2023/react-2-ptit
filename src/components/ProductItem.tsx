import React from "react";

export type Review = {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
};

export type Dimensions = {
  width: number;
  height: number;
  depth: number;
};

export type Meta = {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
};

export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: Dimensions;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: Review[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: Meta;
  images: string[];
  thumbnail: string;
};

type Props = {
  product: Product;
};

const cardStyle: React.CSSProperties = {
  border: "1px solid #e0e0e0",
  borderRadius: 12,
  padding: 16,
  width: 320,
  background: "#fff",
  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  display: "flex",
  flexDirection: "column",
  gap: 8,
};

const imgStyle: React.CSSProperties = {
  width: "100%",
  height: 180,
  objectFit: "cover",
  borderRadius: 8,
  background: "#f5f5f5",
};

const tagStyle: React.CSSProperties = {
  display: "inline-block",
  background: "#f0f0f0",
  color: "#333",
  borderRadius: 8,
  padding: "2px 8px",
  fontSize: 12,
  marginRight: 4,
  marginBottom: 2,
};

export default function ProductItem({ product }: Props) {
  return (
    <div style={cardStyle}>
      <img src={product.thumbnail} alt={product.title} style={imgStyle} />
      <h3 style={{ margin: "8px 0 4px 0" }}>{product.title}</h3>
      <div style={{ color: "#888", fontSize: 14 }}>
        {product.brand} • {product.category}
      </div>
      <div style={{ fontWeight: 600, fontSize: 18, color: "#1976d2" }}>
        ${product.price.toFixed(2)}{" "}
        <span style={{ color: "#e53935", fontSize: 14 }}>
          -{product.discountPercentage}%
        </span>
      </div>
      <div style={{ fontSize: 14, color: "#555" }}>{product.description}</div>
      <div>
        {product.tags.map((tag) => (
          <span key={tag} style={tagStyle}>
            {tag}
          </span>
        ))}
      </div>
      <div style={{ fontSize: 13, color: "#666" }}>
        <b>Kho:</b> {product.stock} | <b>Đánh giá:</b> {product.rating}⭐
      </div>
      <div style={{ fontSize: 13, color: "#666" }}>
        <b>Kích thước:</b> {product.dimensions.width} x{" "}
        {product.dimensions.height} x {product.dimensions.depth} mm
      </div>
      <div style={{ fontSize: 13, color: "#666" }}>
        <b>Bảo hành:</b> {product.warrantyInformation}
      </div>
      <div style={{ fontSize: 13, color: "#666" }}>
        <b>Vận chuyển:</b> {product.shippingInformation}
      </div>
      <div style={{ fontSize: 13, color: "#666" }}>
        <b>Trạng thái:</b> {product.availabilityStatus}
      </div>
      <div style={{ fontSize: 13, color: "#666" }}>
        <b>Chính sách đổi trả:</b> {product.returnPolicy}
      </div>
      <div style={{ fontSize: 13, color: "#666" }}>
        <b>Số lượng tối thiểu:</b> {product.minimumOrderQuantity}
      </div>
      <div style={{ fontSize: 13, color: "#666" }}>
        <b>SKU:</b> {product.sku} | <b>Barcode:</b> {product.meta.barcode}
      </div>
      <div style={{ fontSize: 13, color: "#666" }}>
        <b>Ngày tạo:</b> {new Date(product.meta.createdAt).toLocaleDateString()}
      </div>
      <div style={{ fontSize: 13, color: "#666" }}>
        <b>QR:</b>{" "}
        <img
          src={product.meta.qrCode}
          alt="QR Code"
          style={{ width: 32, height: 32, verticalAlign: "middle" }}
        />
      </div>
      <div>
        <b>Hình ảnh khác:</b>
        <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
          {product.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Ảnh ${idx + 1}`}
              style={{
                width: 40,
                height: 40,
                objectFit: "cover",
                borderRadius: 4,
                border: "1px solid #eee",
              }}
            />
          ))}
        </div>
      </div>
      <div>
        <b>Đánh giá:</b>
        <ul style={{ paddingLeft: 18, margin: 0 }}>
          {product.reviews.map((review, idx) => (
            <li key={idx} style={{ fontSize: 13, marginBottom: 2 }}>
              <span style={{ color: "#ffb300" }}>★</span> {review.rating} -{" "}
              {review.comment} <br />
              <span style={{ color: "#888" }}>
                {review.reviewerName} (
                {new Date(review.date).toLocaleDateString()})
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
