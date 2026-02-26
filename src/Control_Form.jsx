import React, { useState } from "react";

const Control_Form = () => {
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");

  let handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    console.log("Email:", email, "Password:", password);
  };

  let handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  let handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={handleEmailChange}
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={handlePasswordChange}
        />

        <button type="submit">Submit</button>
      </form>

      <h1>Email: {email}</h1>
      <h1>Password: {password}</h1>
    </div>
  );
};

export default Control_Form;



// import React, { useState } from "react";

// const Control_Form = () => {
//   let [email, setEmail] = useState("");
//   let [password, setPassword] = useState("");

//   let handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Email:", email, "Password:", password);
//     // Add your form submission logic here
//   };

//   let handleEmailChange = (e) => {
//     setEmail(e.target.value);
//     console.log(e.target.value);
//   };

//   let handlePasswordChange = (e) => {
//     setPassword(e.target.value);
//   };

//   return (
//     <div>
//       <div>
//         <h2>Login</h2>
//         <form onSubmit={handleSubmit}>
//           <input
//             type="email"
//             placeholder="Enter email"
//             value={email}
//             onChange={handleEmailChange}
//           />
//           <input
//             type="password"
//             placeholder="Enter password"
//             value={password}
//             onChange={handlePasswordChange}
//           />
//           <button type="submit">Submit</button>
//         </form>
//       </div>
//       <h1>Email: {email}</h1>

//       <h1>Password: {password}</h1>
//     </div>
//   );
// };

// export default Control_Form;
