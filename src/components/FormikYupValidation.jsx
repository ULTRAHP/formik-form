// import React, { useState } from "react";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";

// // CONTACT FORM VALIDATION
// const ContactSchema = Yup.object({
//   fullName: Yup.string()
//     .min(2, "Full Name must be at least 2 characters")
//     .required("Full Name is Required"),

//   email: Yup.string()
//     .email("Invalid Email Address")
//     .required("Email is Required"),

//   message: Yup.string()
//     .min(10, "Message must be at least 10 characters")
//     .required("Message is Required"),
// });

// function ContactForm() {
//   return (
//     <Formik
//       initialValues={{
//         fullName: "",
//         email: "",
//         message: "",
//       }}
//       validationSchema={ContactSchema}
//       onSubmit={(values, { resetForm }) => {
//         console.log(values);
//         resetForm();
//       }}
//     >
//       <div className="max-w-xl mx-auto bg-gray-900 text-white border border-gray-700 shadow-xl rounded-xl p-8">
//         <h2 className="text-3xl font-bold text-center text-cyan-400 mb-6">
//           Contact Form
//         </h2>

//         <Form className="space-y-5">
//           <div>
//             <label className="block font-medium mb-2 text-gray-300">
//               Full Name
//             </label>

//             <Field
//               type="text"
//               name="fullName"
//               placeholder="Enter your Full Name"
//               className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
//             />

//             <ErrorMessage
//               name="fullName"
//               component="div"
//               className="text-red-400 text-sm mt-1"
//             />
//           </div>

//           <div>
//             <label className="block font-medium mb-2 text-gray-300">
//               Email Address
//             </label>

//             <Field
//               type="email"
//               name="email"
//               placeholder="Enter your Email Address"
//               className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
//             />

//             <ErrorMessage
//               name="email"
//               component="div"
//               className="text-red-400 text-sm mt-1"
//             />
//           </div>

//           <div>
//             <label className="block font-medium mb-2 text-gray-300">
//               Message
//             </label>

//             <Field
//               as="textarea"
//               rows="5"
//               name="message"
//               placeholder="Enter your Message"
//               className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
//             />

//             <ErrorMessage
//               name="message"
//               component="div"
//               className="text-red-400 text-sm mt-1"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-cyan-500 hover:bg-cyan-600 text-black py-3 rounded-lg font-semibold transition"
//           >
//             Submit
//           </button>
//         </Form>
//       </div>
//     </Formik>
//   );
// }

// // SIGNUP FORM VALIDATION
// const SignupSchema = Yup.object({
//   email: Yup.string()
//     .email("Invalid Email Address")
//     .required("Email is Required"),

//   password: Yup.string()
//     .min(6, "Password must be at least 6 characters")
//     .required("Password is Required"),

//   confirmPassword: Yup.string()
//     .oneOf([Yup.ref("password"), null], "Passwords must match")
//     .required("Confirm Password is Required"),
// });

// function SignupForm() {
//   return (
//     <Formik
//       initialValues={{
//         email: "",
//         password: "",
//         confirmPassword: "",
//       }}
//       validationSchema={SignupSchema}
//       onSubmit={(values, { resetForm }) => {
//         alert("Sign Up completed successfully!");
//         console.log(values);
//         resetForm();
//       }}
//     >
//       <div className="max-w-xl mx-auto bg-gray-900 text-white border border-gray-700 shadow-xl rounded-xl p-8">
//         <h2 className="text-3xl font-bold text-center text-yellow-400 mb-6">
//           Sign-Up Form
//         </h2>

//         <Form className="space-y-5">
//           <div>
//             <label className="block font-medium mb-2 text-gray-300">
//               Email Address
//             </label>

//             <Field
//               type="email"
//               name="email"
//               placeholder="Enter your Email Address"
//               className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
//             />

//             <ErrorMessage
//               name="email"
//               component="div"
//               className="text-red-400 text-sm mt-1"
//             />
//           </div>

//           <div>
//             <label className="block font-medium mb-2 text-gray-300">
//               Password
//             </label>

//             <Field
//               type="password"
//               name="password"
//               placeholder="Enter your Password"
//               className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
//             />

//             <ErrorMessage
//               name="password"
//               component="div"
//               className="text-red-400 text-sm mt-1"
//             />
//           </div>

//           <div>
//             <label className="block font-medium mb-2 text-gray-300">
//               Confirm Password
//             </label>

//             <Field
//               type="password"
//               name="confirmPassword"
//               placeholder="Confirm your Password"
//               className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
//             />

//             <ErrorMessage
//               name="confirmPassword"
//               component="div"
//               className="text-red-400 text-sm mt-1"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-yellow-500 hover:bg-pink-600 text-black py-3 rounded-lg font-semibold transition"
//           >
//             Sign Up
//           </button>
//         </Form>
//       </div>
//     </Formik>
//   );
// }

// // FEEDBACK FORM VALIDATION
// const FeedbackSchema = Yup.object({
//   studentName: Yup.string()
//     .required("Student Name is Required")
//     .min(2, "Student Name must be at least 2 characters"),

//   age: Yup.number()
//     .min(18, "Age must be at least 18")
//     .max(99, "Age must be below 100")
//     .required("Age is Required"),

//   course: Yup.string().required("Please select a course"),

//   comments: Yup.string().test(
//     "comments-length",
//     "Comments must be at least 15 characters",
//     (value) => !value || value.length >= 15
//   ),
// });

// function FeedbackForm() {
//   return (
//     <Formik
//       initialValues={{
//         studentName: "",
//         age: "",
//         course: "",
//         comments: "",
//       }}
//       validationSchema={FeedbackSchema}
//       onSubmit={(values, { resetForm, setSubmitting }) => {
//         setTimeout(() => {
//           console.log(values);
//           alert("Feedback Submitted Successfully!");
//           resetForm();
//           setSubmitting(false);
//         }, 2000);
//       }}
//     >
//       {({ isSubmitting }) => (
//         <div className="max-w-xl mx-auto bg-gray-900 text-white border border-gray-700 shadow-xl rounded-xl p-8">
//           <h2 className="text-3xl font-bold text-center text-green-400 mb-6">
//             Course Feedback Form
//           </h2>

//           <Form className="space-y-5">
//             <div>
//               <label className="block font-medium mb-2 text-gray-300">
//                 Student Name
//               </label>

//               <Field
//                 type="text"
//                 name="studentName"
//                 placeholder="Enter your name"
//                 className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
//               />

//               <ErrorMessage
//                 name="studentName"
//                 component="div"
//                 className="text-red-400 text-sm mt-1"
//               />
//             </div>

//             <div>
//               <label className="block font-medium mb-2 text-gray-300">
//                 Age
//               </label>

//               <Field
//                 type="number"
//                 name="age"
//                 placeholder="Enter Age"
//                 className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
//               />

//               <ErrorMessage
//                 name="age"
//                 component="div"
//                 className="text-red-400 text-sm mt-1"
//               />
//             </div>

//             <div>
//               <label className="block font-medium mb-2 text-gray-300">
//                 Course
//               </label>

//               <Field
//                 as="select"
//                 name="course"
//                 className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
//               >
//                 <option value="">Select Course</option>
//                 <option value="React">React</option>
//                 <option value="Java">Java</option>
//                 <option value="Python">Python</option>
//                 <option value="NodeJS">Node JS</option>
//               </Field>

//               <ErrorMessage
//                 name="course"
//                 component="div"
//                 className="text-red-400 text-sm mt-1"
//               />
//             </div>

//             <div>
//               <label className="block font-medium mb-2 text-gray-300">
//                 Comments (Optional)
//               </label>

//               <Field
//                 as="textarea"
//                 rows="5"
//                 name="comments"
//                 placeholder="Write your feedback..."
//                 className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-green-500"
//               />

//               <ErrorMessage
//                 name="comments"
//                 component="div"
//                 className="text-red-400 text-sm mt-1"
//               />
//             </div>

//             <button
//               type="submit"
//               disabled={isSubmitting}
//               className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-500 text-black py-3 rounded-lg font-semibold transition"
//             >
//               {isSubmitting ? "Submitting..." : "Submit Feedback"}
//             </button>
//           </Form>
//         </div>
//       )}
//     </Formik>
//   );
// }

// // MAIN COMPONENT
// export default function FormikYupValidation() {
//   const [activeForm, setActiveForm] = useState(null);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-black py-10 px-4 text-white">
//       <h1 className="text-5xl font-extrabold text-center mb-8 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
//         Formik & Yup Validation
//       </h1>

//       <div className="flex flex-wrap justify-center gap-4 mb-10">
//         <button
//           onClick={() => setActiveForm("contact")}
//           className={`px-6 py-3 rounded-xl font-semibold transition duration-300 shadow-lg ${
//             activeForm === "contact"
//               ? "bg-cyan-500 text-black"
//               : "bg-gray-800 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black"
//           }`}
//         >
//           Contact Form
//         </button>

//         <button
//           onClick={() => setActiveForm("signup")}
//           className={`px-6 py-3 rounded-xl font-semibold transition duration-300 shadow-lg ${
//             activeForm === "signup"
//               ? "bg-yellow-500 text-black"
//               : "bg-gray-800 border border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black"
//           }`}
//         >
//           Sign-Up Form
//         </button>

//         <button
//           onClick={() => setActiveForm("feedback")}
//           className={`px-6 py-3 rounded-xl font-semibold transition duration-300 shadow-lg ${
//             activeForm === "feedback"
//               ? "bg-green-500 text-black"
//               : "bg-gray-800 border border-green-500 text-green-400 hover:bg-green-500 hover:text-black"
//           }`}
//         >
//           Feedback Form
//         </button>
//       </div>

//       {activeForm === "contact" && <ContactForm />}
//       {activeForm === "signup" && <SignupForm />}
//       {activeForm === "feedback" && <FeedbackForm />}
//     </div>
//   );
import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

// CONTACT FORM VALIDATION
const ContactSchema = Yup.object({
  fullName: Yup.string()
    .min(2, "Full Name must be at least 2 characters")
    .required("Full Name is Required"),

  email: Yup.string()
    .email("Invalid Email Address")
    .required("Email is Required"),

  message: Yup.string()
    .min(10, "Message must be at least 10 characters")
    .required("Message is Required"),
});

function ContactForm() {
  return (
    <Formik
      initialValues={{
        fullName: "",
        email: "",
        message: "",
      }}
      validationSchema={ContactSchema}
      onSubmit={(values, { resetForm }) => {
        console.log(values);
        resetForm();
      }}
    >
      <div className="w-full max-w-xl mx-auto bg-gray-900 text-white border border-gray-700 shadow-xl rounded-xl p-4 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-cyan-400 mb-6">
          Contact Form
        </h2>

        <Form className="space-y-5">
          <div>
            <label className="block text-sm sm:text-base font-medium mb-2 text-gray-300">
              Full Name
            </label>

            <Field
              type="text"
              name="fullName"
              placeholder="Enter your Full Name"
              className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />

            <ErrorMessage
              name="fullName"
              component="div"
              className="text-red-400 text-sm mt-1"
            />
          </div>

          <div>
            <label className="block text-sm sm:text-base font-medium mb-2 text-gray-300">
              Email Address
            </label>

            <Field
              type="email"
              name="email"
              placeholder="Enter your Email Address"
              className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />

            <ErrorMessage
              name="email"
              component="div"
              className="text-red-400 text-sm mt-1"
            />
          </div>

          <div>
            <label className="block text-sm sm:text-base font-medium mb-2 text-gray-300">
              Message
            </label>

            <Field
              as="textarea"
              rows="5"
              name="message"
              placeholder="Enter your Message"
              className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />

            <ErrorMessage
              name="message"
              component="div"
              className="text-red-400 text-sm mt-1"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-black py-3 rounded-lg font-semibold transition"
          >
            Submit
          </button>
        </Form>
      </div>
    </Formik>
  );
}

// SIGNUP FORM VALIDATION
const SignupSchema = Yup.object({
  email: Yup.string()
    .email("Invalid Email Address")
    .required("Email is Required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is Required"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is Required"),
});

function SignupForm() {
  return (
    <Formik
      initialValues={{
        email: "",
        password: "",
        confirmPassword: "",
      }}
      validationSchema={SignupSchema}
      onSubmit={(values, { resetForm }) => {
        alert("Sign Up completed successfully!");
        console.log(values);
        resetForm();
      }}
    >
      <div className="w-full max-w-xl mx-auto bg-gray-900 text-white border border-gray-700 shadow-xl rounded-xl p-4 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-yellow-400 mb-6">
          Sign-Up Form
        </h2>

        <Form className="space-y-5">
          <div>
            <label className="block text-sm sm:text-base font-medium mb-2 text-gray-300">
              Email Address
            </label>

            <Field
              type="email"
              name="email"
              placeholder="Enter your Email Address"
              className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <ErrorMessage
              name="email"
              component="div"
              className="text-red-400 text-sm mt-1"
            />
          </div>

          <div>
            <label className="block text-sm sm:text-base font-medium mb-2 text-gray-300">
              Password
            </label>

            <Field
              type="password"
              name="password"
              placeholder="Enter your Password"
              className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <ErrorMessage
              name="password"
              component="div"
              className="text-red-400 text-sm mt-1"
            />
          </div>

          <div>
            <label className="block text-sm sm:text-base font-medium mb-2 text-gray-300">
              Confirm Password
            </label>

            <Field
              type="password"
              name="confirmPassword"
              placeholder="Confirm your Password"
              className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <ErrorMessage
              name="confirmPassword"
              component="div"
              className="text-red-400 text-sm mt-1"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-3 rounded-lg font-semibold transition"
          >
            Sign Up
          </button>
        </Form>
      </div>
    </Formik>
  );
}

// FEEDBACK FORM VALIDATION
const FeedbackSchema = Yup.object({
  studentName: Yup.string()
    .required("Student Name is Required")
    .min(2, "Student Name must be at least 2 characters"),

  age: Yup.number()
    .min(18, "Age must be at least 18")
    .max(99, "Age must be below 100")
    .required("Age is Required"),

  course: Yup.string().required("Please select a course"),

  comments: Yup.string().test(
    "comments-length",
    "Comments must be at least 15 characters",
    (value) => !value || value.length >= 15
  ),
});

function FeedbackForm() {
  return (
    <Formik
      initialValues={{
        studentName: "",
        age: "",
        course: "",
        comments: "",
      }}
      validationSchema={FeedbackSchema}
      onSubmit={(values, { resetForm, setSubmitting }) => {
        setTimeout(() => {
          console.log(values);
          alert("Feedback Submitted Successfully!");
          resetForm();
          setSubmitting(false);
        }, 2000);
      }}
    >
      {({ isSubmitting }) => (
        <div className="w-full max-w-xl mx-auto bg-gray-900 text-white border border-gray-700 shadow-xl rounded-xl p-4 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-green-400 mb-6">
            Course Feedback Form
          </h2>

          <Form className="space-y-5">
            <div>
              <label className="block text-sm sm:text-base font-medium mb-2 text-gray-300">
                Student Name
              </label>

              <Field
                type="text"
                name="studentName"
                placeholder="Enter your name"
                className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <ErrorMessage
                name="studentName"
                component="div"
                className="text-red-400 text-sm mt-1"
              />
            </div>

            <div>
              <label className="block text-sm sm:text-base font-medium mb-2 text-gray-300">
                Age
              </label>

              <Field
                type="number"
                name="age"
                placeholder="Enter Age"
                className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <ErrorMessage
                name="age"
                component="div"
                className="text-red-400 text-sm mt-1"
              />
            </div>

            <div>
              <label className="block text-sm sm:text-base font-medium mb-2 text-gray-300">
                Course
              </label>

              <Field
                as="select"
                name="course"
                className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Select Course</option>
                <option value="React">React</option>
                <option value="Java">Java</option>
                <option value="Python">Python</option>
                <option value="NodeJS">Node JS</option>
              </Field>

              <ErrorMessage
                name="course"
                component="div"
                className="text-red-400 text-sm mt-1"
              />
            </div>

            <div>
              <label className="block text-sm sm:text-base font-medium mb-2 text-gray-300">
                Comments (Optional)
              </label>

              <Field
                as="textarea"
                rows="5"
                name="comments"
                placeholder="Write your feedback..."
                className="w-full border border-gray-700 bg-gray-800 text-white rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base resize-none focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <ErrorMessage
                name="comments"
                component="div"
                className="text-red-400 text-sm mt-1"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-500 text-black py-3 rounded-lg font-semibold transition"
            >
              {isSubmitting ? "Submitting..." : "Submit Feedback"}
            </button>
          </Form>
        </div>
      )}
    </Formik>
  );
}

// MAIN COMPONENT
export default function FormikYupValidation() {
  const [activeForm, setActiveForm] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-black py-6 sm:py-10 px-3 sm:px-6 text-white">
      <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-center mb-6 sm:mb-8 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
        Formik & Yup Validation
      </h1>

      <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-10">
        <button
          onClick={() => setActiveForm("contact")}
          className={`w-full sm:w-auto px-4 sm:px-6 py-3 rounded-xl font-semibold transition duration-300 shadow-lg ${
            activeForm === "contact"
              ? "bg-cyan-500 text-black"
              : "bg-gray-800 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black"
          }`}
        >
          Contact Form
        </button>

        <button
          onClick={() => setActiveForm("signup")}
          className={`w-full sm:w-auto px-4 sm:px-6 py-3 rounded-xl font-semibold transition duration-300 shadow-lg ${
            activeForm === "signup"
              ? "bg-yellow-500 text-black"
              : "bg-gray-800 border border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black"
          }`}
        >
          Sign-Up Form
        </button>

        <button
          onClick={() => setActiveForm("feedback")}
          className={`w-full sm:w-auto px-4 sm:px-6 py-3 rounded-xl font-semibold transition duration-300 shadow-lg ${
            activeForm === "feedback"
              ? "bg-green-500 text-black"
              : "bg-gray-800 border border-green-500 text-green-400 hover:bg-green-500 hover:text-black"
          }`}
        >
          Feedback Form
        </button>
      </div>

      {activeForm === "contact" && <ContactForm />}
      {activeForm === "signup" && <SignupForm />}
      {activeForm === "feedback" && <FeedbackForm />}
    </div>
  );
}