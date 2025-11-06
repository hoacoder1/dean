import { useEffect } from "react";

export default function FlyToCart({ triggerRef, imgRef }) {
  useEffect(() => {
    if (!triggerRef?.current || !imgRef?.current) {
      console.warn("FlyToCart: thiếu ref");
      return;
    }

    const handleClick = () => {
      const cartIcon =
        document.getElementById("cart-icon") ||
        document.querySelector(".cart-icon");

      if (!cartIcon) {
        console.warn("Không tìm thấy #cart-icon hoặc .cart-icon");
        return;
      }

      const sourceImg = imgRef.current;
      const imgRect = sourceImg.getBoundingClientRect();
      const cartRect = cartIcon.getBoundingClientRect();

      const clone = sourceImg.cloneNode(true);
      Object.assign(clone.style, {
        position: "fixed",
        top: `${imgRect.top}px`,
        left: `${imgRect.left}px`,
        width: `${imgRect.width}px`,
        height: `${imgRect.height}px`,
        zIndex: 9999,
        pointerEvents: "none",
        borderRadius: "10px",
        boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
        opacity: 1,
        transform: "scale(1)",
        transition:
          "top 1s ease-in-out, left 1s ease-in-out, width 1s ease-in-out, height 1s ease-in-out, opacity 1s ease-in-out, transform 1s ease-in-out",
      });

      document.body.appendChild(clone);
      console.log("Clone ảnh tạo:", clone.src);

      // vị trí đích là trung tâm cart icon
      const destX = cartRect.left + cartRect.width / 2 - imgRect.width / 4;
      const destY = cartRect.top + cartRect.height / 2 - imgRect.height / 4;

      // chạy animation
      requestAnimationFrame(() => {
        clone.style.top = `${destY}px`;
        clone.style.left = `${destX}px`;
        clone.style.width = "50px";
        clone.style.height = "50px";
        clone.style.opacity = "0.8";
        clone.style.transform = "scale(0.5) rotate(20deg)";
      });

      // giữ lại clone 1.2s để bạn thấy được
      setTimeout(() => {
        if (clone && clone.parentNode) {
          clone.remove();
          console.log("Clone bị xoá sau animation.");
        }
      }, 1300);
    };

    const el = triggerRef.current;
    el.addEventListener("click", handleClick);
    return () => el.removeEventListener("click", handleClick);
  }, [triggerRef, imgRef]);

  return null;
}
