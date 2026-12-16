import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <div className="logo">
            tez<span>taom</span>
          </div>
          <p>Быстрая доставка горячей еды</p>
        </div>
        <div className="footer-contacts">
          <p>
            <strong>Адрес:</strong> г. Ташкент, ул. Амира Темура, 15
          </p>
          <p>
            <strong>Телефон:</strong> +998 (90) 123-45-67
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
