import { useEffect, useState } from "react";
import { Pagination, Spin } from "antd";
import { useSearchParams } from "react-router-dom";
import ProductSection from "../ProductSection";

function ProductSectionPages({ apiUrl, products: productsProp, pageSize = 12, filters }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const [currentPage, setCurrentPage] = useState(parseInt(searchParams.get("page")) || 1);

  // 🔹 Lấy dữ liệu ban đầu
  useEffect(() => {
    setLoading(true);
    if (apiUrl) {
      fetch(apiUrl)
        .then((res) => res.json())
        .then((data) => {
          setProducts([...data].reverse());
          setLoading(false);
        })
        .catch((err) => {
          console.error("❌ Lỗi tải sản phẩm:", err);
          setLoading(false);
        });
    } else if (productsProp) {
      setProducts(productsProp);
      setLoading(false);
    }
  }, [apiUrl, productsProp]);

  // 🔹 Cập nhật khi có sản phẩm mới thêm
  useEffect(() => {
    const handleNewProduct = (event) => {
      const newProduct = event.detail;
      setProducts((prev) => [newProduct, ...prev]);
    };
    window.addEventListener("newProductAdded", handleNewProduct);
    return () => window.removeEventListener("newProductAdded", handleNewProduct);
  }, []);

  // 🔹 Lọc sản phẩm (AND logic)
  useEffect(() => {
    let filtered = [...products];

    if (filters?.theLoai?.length) {
      filtered = filtered.filter((p) => filters.theLoai.includes(p.theLoai));
    }

    if (filters?.gia?.length) {
      filtered = filtered.filter((p) => {
        return filters.gia.some((range) => {
          const [min, max] = range.split("-").map(Number);
          return p.price >= min && p.price <= max;
        });
      });
    }

    // ✅ Reset về trang 1 khi bộ lọc thay đổi
    setCurrentPage(1);
    setSearchParams({ page: 1 });
    setFilteredProducts(filtered);
  }, [filters, products, setSearchParams]); // ✅ thêm setSearchParams để hết warning

  // 🔹 Theo dõi khi URL đổi (click sang trang khác)
  useEffect(() => {
    const page = parseInt(searchParams.get("page")) || 1;
    setCurrentPage(page);
  }, [searchParams]);

  // 🔹 Phân trang
  const totalItems = filteredProducts.length;
  // eslint-disable-next-line no-unused-vars
  const totalPages = Math.ceil(totalItems / pageSize); // (nếu không dùng, tắt warning bằng dòng trên)

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSearchParams({ page });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ textAlign: "center", marginBottom: 40 }}>
      {loading ? (
        <div
          style={{
            minHeight: 300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Spin size="large" tip="Đang tải sản phẩm..." />
        </div>
      ) : (
        <>
          <ProductSection products={currentProducts} />
          <Pagination
            current={currentPage}
            total={totalItems}
            pageSize={pageSize}
            onChange={handlePageChange}
            showSizeChanger={false}
            style={{ marginTop: 40, display: "flex", justifyContent: "center" }}
          />
        </>
      )}
    </div>
  );
}

export default ProductSectionPages;
