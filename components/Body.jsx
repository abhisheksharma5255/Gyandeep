
// function Body() {
//   return (
//     <div className="container col-xl-10 col-xxl-8 px-4 py-5">

//       <div className="row align-items-center g-lg-5 py-5">

//         {/* LEFT SIDE */}
//         <div className="col-lg-7 text-center text-lg-start">

//           <h1 className="display-4 fw-bold lh-1 text-body-emphasis mb-3" id="Institute-name">
//           🎓GYANDEEP INSTITUTE </h1>
          
//           <hr />
//           <h4> Start Your Learning Journey Today </h4>

//           <p className="col-lg-10 fs-4">
//             Ajay Sir (M.A. History), with 8+ years of teaching experience and 5000+ students successfully guided.
          
//           </p>

//         </div>

//         {/* RIGHT SIDE FORM */}
//         <div className="col-md-10 mx-auto col-lg-5">

//           <form className="p-4 p-md-5 border rounded-4 bg-body-tertiary shadow">

//             {/* EMAIL */}
//             <div className="form-floating mb-3">

//               <input
//                 type="text"
//                 className="form-control"
//                 id="floatingInput"
//                 placeholder="+91-0000 0000"
//               />

//               <label htmlFor="floatingInput">
//                Name
//               </label>

//             </div>

//             {/* PASSWORD */}
//             <div className="form-floating mb-3">

//               <input
//                 type="password"
//                 className="form-control"
//                 id="floatingPassword"
//                 placeholder="Password"
//               />

//               <label htmlFor="floatingPassword">
//                  Contact No.
//               </label>

//               {/* Class */}
//             <div className="form-floating mb-3" id="Class-Name">

//               <input
//                 type="password"
//                 className="form-control"
//                 id="floatingPassword"
//                 placeholder="Class"
//               />

//               <label htmlFor="floatingPassword">
//                  Class
//               </label>

              

//             </div>

//             {/* CHECKBOX */}
//             <div className="checkbox mb-3">

//               <label>
//                 <input type="checkbox" value="remember-me" />{" "}
//                 Kindly grant us permission to contact you regarding your query.
//               </label>

//             </div>
//             </div>

//             {/* BUTTON */}
//             <button
//               className="w-100 btn btn-lg btn-primary"
//               type="submit"
//             >
//               SUBMIT
//             </button>

//             <hr className="my-4" />

//             <small className="text-body-secondary">
//               By Submiiting Form, you agree to our Terms &
//               Conditions and Privacy Policy.
//             </small>

//           </form>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default Body;

function Body() {
  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5">

      <div className="row align-items-center g-lg-5 py-5">

        {/* LEFT SIDE */}
        <div className="col-lg-7 text-center text-lg-start">

          {/* Heading */}
          <h1
            className="display-4 fw-bold lh-1 text-primary mb-3"
            id="Institute-name"
          >
            🎓 GYANDEEP INSTITUTE
          </h1>

          <hr />

          {/* Sub Heading */}
          <h4 className="fw-semibold text-dark mb-4">
            Start Your Learning Journey Today 🚀
          </h4>

          {/* Stylish Director Card */}
          <div
            className="p-4 mt-4 rounded-4 shadow-lg"
            style={{
              background: "linear-gradient(135deg, #c3c6c9, #4dabf7)",
              color: "white",
              maxWidth: "650px",
            }}
          >

            <h3 className="fw-bold mb-3">
              👨‍🏫 Director : Ajay Sir
            </h3>

            <p className="fs-5 mb-2">
              🎓 <strong>M.A. History</strong>
            </p>

            <p className="fs-5 mb-2">
              📚 8+ Years of Teaching Experience
            </p>

            <p className="fs-5 mb-0">
              🏆 Successfully Guided 5000+ Students
            </p>

          </div>

          {/* FEATURE POINTS */}
          <div className="mt-5">

            <div className="d-flex align-items-center mb-3 bg-light p-3 rounded shadow-sm">
              <span className="fs-3 me-3">📘</span>
              <span className="fs-5 fw-semibold">
                Classes from 1st to 12th (All Subjects)
              </span>
            </div>

            <div className="d-flex align-items-center mb-3 bg-light p-3 rounded shadow-sm">
              <span className="fs-3 me-3">👨‍🏫</span>
              <span className="fs-5 fw-semibold">
                Experienced Teachers for Every Subject
              </span>
            </div>

            <div className="d-flex align-items-center mb-3 bg-light p-3 rounded shadow-sm">
              <span className="fs-3 me-3">🎯</span>
              <span className="fs-5 fw-semibold">
                Personal Attention & Regular Tests
              </span>
            </div>

            <div className="d-flex align-items-center mb-3 bg-light p-3 rounded shadow-sm">
              <span className="fs-3 me-3">🚌</span>
              <span className="fs-5 fw-semibold">
                Transport Facility Available
              </span>
            </div>

            <div className="d-flex align-items-center mb-3 bg-light p-3 rounded shadow-sm">
              <span className="fs-3 me-3">🏆</span>
              <span className="fs-5 fw-semibold">
                Scholarship Test & Performance Tracking
              </span>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE FORM */}
        <div className="col-md-10 mx-auto col-lg-5">

          <form className="p-4 p-md-5 border rounded-4 bg-body-tertiary shadow-lg">

            <h3 className="text-center mb-4 fw-bold text-primary">
              Enquiry Form 📋
            </h3>

            {/* NAME */}
            <div className="form-floating mb-3">

              <input
                type="text"
                className="form-control"
                id="floatingInput"
                placeholder="Your Name"
              />

              <label htmlFor="floatingInput">
                Name
              </label>

            </div>

            {/* CONTACT */}
            <div className="form-floating mb-3">

              <input
                type="text"
                className="form-control"
                id="floatingContact"
                placeholder="+91-0000000000"
              />

              <label htmlFor="floatingContact">
                Contact No.
              </label>

            </div>

            {/* CLASS */}
            <div className="form-floating mb-3">

              <input
                type="text"
                className="form-control"
                id="floatingClass"
                placeholder="Class"
              />

              <label htmlFor="floatingClass">
                Class
              </label>

            </div>

            {/* CHECKBOX */}
            <div className="checkbox mb-3">

              <label>
                <input type="checkbox" value="remember-me" />{" "}
                Kindly grant us permission to contact you regarding your query.
              </label>

            </div>

            {/* BUTTON */}
            <button
              className="w-100 btn btn-lg btn-primary"
              type="submit"
            >
              SUBMIT
            </button>

            <hr className="my-4" />

            <small className="text-body-secondary">
              By submitting this form, you agree to our Terms &
              Conditions and Privacy Policy.
            </small>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Body;