// import WEBLOGO from "../assets/logoweb.png";
// function Header() {
//   return (
//     <div>
//       <header className="p-3 text-bg-dark">
//         <div className="container">
//           <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start">
//             {/* Logo */}
//             <a
//               href="/"
//               className="d-flex align-items-center mb-2 mb-lg-0 text-white text-decoration-none"
//             >
//               <svg
//                 className="bi me-2"
//                 width="40"
//                 height="32"
//                 role="img"
//                 aria-label="Bootstrap"
//               >
//                 <use xlinkHref="#bootstrap"></use>
//               </svg>
//             </a>

//             {/* Nav Links */}
//             <ul className="nav col-12 col-lg-auto me-lg-auto mb-2 justify-content-center mb-md-0">
//               <li>
//                 <a href="#" className="nav-link px-2 text-secondary">
//                   Home
//                 </a>
//               </li>

//               <li>
//                 <a href="#" className="nav-link px-2 text-white">
//                   Courses
//                 </a>
//               </li>

//               <li>
//                 <a href="#" className="nav-link px-2 text-white">
//                   Placemnets
//                 </a>
//               </li>

//               <li>
//                 <a href="#" className="nav-link px-2 text-white">
//                   FAQs
//                 </a>
//               </li>

//               <li>
//                 <a href="#" className="nav-link px-2 text-white">
//                   About
//                 </a>
//               </li>
//             </ul>

//             {/* Search */}
//             <form
//               className="col-12 col-lg-auto mb-3 mb-lg-0 me-lg-3"
//               role="search"
//             >
//               <input
//                 type="search"
//                 className="form-control form-control-dark text-bg-light"
//                 placeholder="Search..Courses"
//                 aria-label="Search"
//               />
//             </form>

//             {/* Buttons */}
//             <div className="text-end">
//               <button type="button" className="btn btn-outline-light me-2">
//                 Study📚
//               </button>

//               <button type="button" className="btn btn-warning">
//                 Enroll-Now👨🏻‍🎓
//               </button>
//             </div>
//           </div>
//         </div>
//       </header>
//     </div>
//   );
// }

// export default Header;


import WEBLOGO from "../assets/logoweb.png";

function Header() {
  return (
    <div>
      <header className="p-3 bg-primary">
        <div className="container">
          <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start">
            
            {/* Logo */}
            <a
              href="/"
              className="d-flex align-items-center mb-2 mb-lg-0 text-white text-decoration-none me-4"
            >
              <div
  style={{
    width: "80px",
    height: "80px",
    backgroundColor: "white",
    borderRadius: "30%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  }}
>
  <img
    src={WEBLOGO}
    alt="Logo"
    style={{
      width: "70px",
      height: "70px",
      objectFit: "contain",
    }}
  />
</div>
            </a>

            {/* Nav Links */}
            <ul className="nav col-12 col-lg-auto me-lg-auto mb-2 justify-content-center mb-md-0">
              <li>
               <a
  href="#"
  className="nav-link px-3 rounded"
  style={{
    color: "white",
    transition: "0.3s",
    display: "inline-block"
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.backgroundColor = "white";
    e.currentTarget.style.color = "#0d6efd";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.backgroundColor = "transparent";
    e.currentTarget.style.color = "white";
  }}
>
  Home
</a>
              </li>

              <li>
               <a
  href="#"
  className="nav-link px-3 rounded"
  style={{
    color: "white",
    transition: "0.3s",
    display: "inline-block"
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.backgroundColor = "white";
    e.currentTarget.style.color = "#0d6efd";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.backgroundColor = "transparent";
    e.currentTarget.style.color = "white";
  }}
>
  Courses
</a>
              </li>

              <li>
                <a
  href="#"
  className="nav-link px-3 rounded"
  style={{
    color: "white",
    transition: "0.3s",
    display: "inline-block"
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.backgroundColor = "white";
    e.currentTarget.style.color = "#0d6efd";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.backgroundColor = "transparent";
    e.currentTarget.style.color = "white";
  }}
>
  Achievements
</a>
              </li>

              <li>
                <a
  href="#"
  className="nav-link px-3 rounded"
  style={{
    color: "white",
    transition: "0.3s",
    display: "inline-block"
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.backgroundColor = "white";
    e.currentTarget.style.color = "#0d6efd";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.backgroundColor = "transparent";
    e.currentTarget.style.color = "white";
  }}
>
  FAQs
</a>
              </li>

              <li>
                <a
  href="#"
  className="nav-link px-3 rounded"
  style={{
    color: "white",
    transition: "0.3s",
    display: "inline-block"
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.backgroundColor = "white";
    e.currentTarget.style.color = "#0d6efd";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.backgroundColor = "transparent";
    e.currentTarget.style.color = "white";
  }}
>
  About
</a>
              </li>
            </ul>

            {/* Search */}
            <form
              className="col-12 col-lg-auto mb-3 mb-lg-0 me-lg-3"
              role="search"
            >
              <input
                type="search"
                className="form-control form-control-dark text-bg-light"
                placeholder="Search..Courses"
                aria-label="Search"
              />
            </form>

            {/* Buttons */}
            <div className="text-end">
              <button type="button" className="btn btn-outline-light me-2">
                Study📚
              </button>

              <button type="button" className="btn btn-outline-light me-2">
                Enroll-Now👨🏻‍🎓
              </button>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default Header;