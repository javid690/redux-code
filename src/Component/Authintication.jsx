import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, logOut } from "../feature/authSlice";

const Authintication = () => {
  const dispatch = useDispatch();
  const { isLoggind, user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData));
  };

  return (
    <div>
      {isLoggind ? (
        <div>
          <h2>Welcome {user?.name}</h2>
          <p>{user?.email}</p>

          <button onClick={() => dispatch(logOut())}>Logout</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
          />

          <button type="submit">Login</button>
        </form>
      )}
    </div>
  );
};

export default Authintication;
