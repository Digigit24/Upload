const LetterheadDesign = ({ position = 'header' }) => {
  if (position === 'header') {
    return (
      <div className="letterhead-header">
        <div className="letterhead-logo">
          <div className="logo-placeholder">LOGO</div>
        </div>
        <div className="letterhead-company-info">
          <h1>Your Company Name</h1>
          <p>123 Business Street, City, State 12345</p>
          <p>Phone: (123) 456-7890 | Email: info@company.com</p>
        </div>
        <div className="letterhead-design-element"></div>
      </div>
    );
  }

  // Footer letterhead
  return (
    <div className="letterhead-footer">
      <div className="letterhead-design-element"></div>
      <div className="letterhead-footer-content">
        <p>www.yourcompany.com | Follow us on social media</p>
        <p>© {new Date().getFullYear()} Your Company Name. All rights reserved.</p>
      </div>
    </div>
  );
};

export default LetterheadDesign;
