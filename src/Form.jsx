import { useState, useEffect } from "react";

function FormComponent() {
  const initialState = {
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    country: "",
    zip: "",
    gender: ""
  };

  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [dataList, setDataList] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("formData")) || [];
    setDataList(savedData);
  }, []);

  // Handle Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Phone validation (only numbers)
    if (name === "phone" && !/^[0-9]*$/.test(value)) return;

    setFormData({ ...formData, [name]: value });
  };

  // Validation
  const validate = () => {
    let err = {};

    if (!formData.firstName) err.firstName = "First Name required";
    if (!formData.lastName) err.lastName = "Last Name required";

    if (!formData.phone) {
      err.phone = "Phone required";
    } else if (formData.phone.length !== 10) {
      err.phone = "Must be 10 digits";
    }

    if (!formData.email) {
      err.email = "Email required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      err.email = "Invalid email";
    }

    if (!formData.address) err.address = "Address required";
    if (!formData.city) err.city = "City required";
    if (!formData.state) err.state = "State required";
    if (!formData.country) err.country = "Country required";

    if (!formData.zip) {
      err.zip = "Zip required";
    } else if (!/^[0-9]{6}$/.test(formData.zip)) {
      err.zip = "Invalid Zip";
    }

    if (!formData.gender) err.gender = "Select gender";

    return err;
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const updatedList = [...dataList, formData];
    setDataList(updatedList);

    localStorage.setItem("formData", JSON.stringify(updatedList));

    setFormData(initialState);
    setErrors({});
  };

  return (
    <div className="main">
      
      {/* LEFT SIDE FORM */}
      <div className="form-section">
        <h2>Registration Form</h2>

        <form onSubmit={handleSubmit}>
          <input name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange}/>
          <p>{errors.firstName}</p>

          <input name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange}/>
          <p>{errors.lastName}</p>

          <input name="phone" placeholder="Phone" maxLength="10" value={formData.phone} onChange={handleChange}/>
          <p>{errors.phone}</p>

          <input name="email" placeholder="Email" value={formData.email} onChange={handleChange}/>
          <p>{errors.email}</p>

          <input name="address" placeholder="Address" value={formData.address} onChange={handleChange}/>
          <p>{errors.address}</p>

          <input name="city" placeholder="City" value={formData.city} onChange={handleChange}/>
          <p>{errors.city}</p>

          <input name="state" placeholder="State" value={formData.state} onChange={handleChange}/>
          <p>{errors.state}</p>

          <input name="country" placeholder="Country" value={formData.country} onChange={handleChange}/>
          <p>{errors.country}</p>

          <input name="zip" placeholder="Zip Code" value={formData.zip} onChange={handleChange}/>
          <p>{errors.zip}</p>

          {/* Extra Field */}
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
          <p>{errors.gender}</p>

          <button type="submit">Submit</button>
        </form>
      </div>

      {/* RIGHT SIDE CARDS */}
      <div className="card-section">
        <h2>Submitted Data</h2>

        {dataList.map((item, index) => (
          <div className="card" key={index}>
            <h3>{item.firstName} {item.lastName}</h3>
            <p>📞 {item.phone}</p>
            <p>📧 {item.email}</p>
            <p>{item.address}</p>
            <p>{item.city}, {item.state}</p>
            <p>{item.country} - {item.zip}</p>
            <p>Gender: {item.gender}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default FormComponent;