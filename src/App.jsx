import { useState, useEffect } from "react";

function App() {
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

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("formData")) || [];
    setDataList(saved);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone" && !/^[0-9]*$/.test(value)) return;

    setFormData({ ...formData, [name]: value });
  };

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

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const updatedData = [...dataList, formData];
    setDataList(updatedData);
    localStorage.setItem("formData", JSON.stringify(updatedData));

    setFormData(initialState);
    setErrors({});
  };

  return (
    <div style={styles.container}>
      
      {/* FORM */}
      <div style={styles.formBox}>
        <h2 style={styles.heading}>Registration Form</h2>

        <form onSubmit={handleSubmit}>

          <input type="text" name="firstName" placeholder="First Name"
            value={formData.firstName} onChange={handleChange} style={styles.input}/>
          <span style={styles.error}>{errors.firstName}</span>

          <input type="text" name="lastName" placeholder="Last Name"
            value={formData.lastName} onChange={handleChange} style={styles.input}/>
          <span style={styles.error}>{errors.lastName}</span>

          <input type="tel" name="phone" placeholder="Phone Number"
            maxLength="10" value={formData.phone} onChange={handleChange} style={styles.input}/>
          <span style={styles.error}>{errors.phone}</span>

          <input type="email" name="email" placeholder="Email"
            value={formData.email} onChange={handleChange} style={styles.input}/>
          <span style={styles.error}>{errors.email}</span>

          <textarea name="address" placeholder="Address"
            value={formData.address} onChange={handleChange} style={styles.input}/>
          <span style={styles.error}>{errors.address}</span>

          <input type="text" name="city" placeholder="City"
            value={formData.city} onChange={handleChange} style={styles.input}/>
          <span style={styles.error}>{errors.city}</span>

          <input type="text" name="state" placeholder="State"
            value={formData.state} onChange={handleChange} style={styles.input}/>
          <span style={styles.error}>{errors.state}</span>

          <input type="text" name="country" placeholder="Country"
            value={formData.country} onChange={handleChange} style={styles.input}/>
          <span style={styles.error}>{errors.country}</span>

          <input type="text" name="zip" placeholder="Zip Code"
            value={formData.zip} onChange={handleChange} style={styles.input}/>
          <span style={styles.error}>{errors.zip}</span>

          <select name="gender" value={formData.gender}
            onChange={handleChange} style={styles.input}>
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
          <span style={styles.error}>{errors.gender}</span>

          <button type="submit" style={styles.button}>Submit</button>
        </form>
      </div>

      {/* CARDS */}
      <div style={styles.cardSection}>
        <h2 style={styles.heading}>Submitted Data</h2>

        {dataList.map((item, index) => (
          <div key={index} style={styles.card}>
            <h3>{item.firstName} {item.lastName}</h3>
            <p>📞 {item.phone}</p>
            <p>📧 {item.email}</p>
            <p>{item.address}</p>
            <p>{item.city}, {item.state}</p>
            <p>{item.country} - {item.zip}</p>
            <p><b>{item.gender}</b></p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;

const styles = {
  container: {
    display: "flex",
    gap: "30px",
    padding: "30px",
    fontFamily: "Arial",
    background: "#f4f6f8"
  },
  formBox: {
    width: "35%",
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },
  cardSection: {
    width: "65%",
    display: "flex",
    flexWrap: "wrap",
    gap: "15px"
  },
  heading: {
    marginBottom: "15px"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },
  error: {
    color: "red",
    fontSize: "12px",
    marginBottom: "5px",
    display: "block"
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px"
  },
  card: {
    width: "250px",
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  }
};