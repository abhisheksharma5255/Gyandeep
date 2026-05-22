function Footer() {
  return (
    <div className="container " id="Fut">
      <footer className="py-3 my-4">
        {/* Footer Links */}
        <ul className="nav justify-content-center border-bottom pb-3 mb-3">
          <li className="nav-item">
            <a href="#" className="nav-link px-2 text-body-secondary">
              Home
            </a>
          </li>

          <li className="nav-item">
            <a href="#" className="nav-link px-2 text-body-secondary">
              Courses
            </a>
          </li>

          <li className="nav-item">
            <a href="#" className="nav-link px-2 text-body-secondary">
              Achievments
            </a>
          </li>

          <li className="nav-item">
            <a href="#" className="nav-link px-2 text-body-secondary">
              FAQs
            </a>
          </li>

          <li className="nav-item">
            <a href="#" className="nav-link px-2 text-body-secondary ">
              About
            </a>
          </li>
        </ul>
        <p className=" text-center nav-link px-2 text-body-secondary">
          Address: Baijal Kothi, In Front of Cantonment Office, Morar, Gwalior
          (M.P.)
        </p>

        {/* Copyright */}
        <div id="Fut">
          <p className="text-center text-body-secondary text-white">
            © 2025 Company, Designed & Developed by Developer Abhishek
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Footer;