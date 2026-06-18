import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import "./Profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("view");

  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    mobile: "",
    gender: "",
    language: "",
    occupation: "",
    city: "",
    state: "",
    pincode: "",
    ProfilePic: "",
    oldPassword: "",
    newPassword: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/users/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(res.data);

      setForm({
        fullName: res.data.fullName || "",
        username: res.data.username || "",
        email: res.data.email || "",
        mobile: res.data.mobile || "",
        gender: res.data.gender || "",
        language: res.data.language || "",
        occupation: res.data.occupation || "",
        city: res.data.city || "",
        state: res.data.state || "",
        pincode: res.data.pincode || "",
        ProfilePic: res.data.ProfilePic || "",
        oldPassword: "",
        newPassword: "",
      });
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const saveProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      await API.put("/users/update-profile", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Profile updated successfully");
      fetchProfile();
      setTab("view");
    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  if (!user) return <h2>Loading...</h2>;

  return (
    <>
      <Navbar />

      <div className="profile-wrapper">

        {/* SIDEBAR */}
        <div className="profile-sidebar">
          <button onClick={() => setTab("view")}>View Profile</button>
          <button onClick={() => setTab("edit")}>Edit Profile</button>
        </div>

        {/* CONTENT */}
        <div className="profile-content">

          {/* VIEW MODE */}
          {tab === "view" && (
            <div className="profile-card">

              <img
                src={user.ProfilePic || "https://via.placeholder.com/150"}
                className="profile-image"
              />

              <h2>{user.fullName || user.username}</h2>

              <table className="profile-table">
                <tbody>
                  <tr><td>Username</td><td>{user.username}</td></tr>
                  <tr><td>Email</td><td>{user.email}</td></tr>
                  <tr><td>Mobile</td><td>{user.mobile}</td></tr>
                  <tr><td>Gender</td><td>{user.gender || "-"}</td></tr>
                  <tr><td>Language</td><td>{user.language || "-"}</td></tr>
                  <tr><td>Occupation</td><td>{user.occupation || "-"}</td></tr>
                  <tr><td>City</td><td>{user.city || "-"}</td></tr>
                  <tr><td>State</td><td>{user.state || "-"}</td></tr>
                  <tr><td>Pincode</td><td>{user.pincode || "-"}</td></tr>
                  <tr><td>Subscription</td><td>{user.subscriptionType}</td></tr>
                  <tr>
                    <td>Member Since</td>
                    <td>{new Date(user.createdAt).toDateString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* EDIT MODE */}
          {tab === "edit" && (
            <div className="profile-card">

              <h2>Edit Profile</h2>

              <table className="profile-table">
                <tbody>

                  <tr>
                    <td>Full Name</td>
                    <td><input name="fullName" value={form.fullName} onChange={handleChange} /></td>
                  </tr>

                  <tr>
                    <td>Username</td>
                    <td><input name="username" value={form.username} onChange={handleChange} /></td>
                  </tr>

                  <tr>
                    <td>Email</td>
                    <td><input name="email" value={form.email} onChange={handleChange} /></td>
                  </tr>

                  <tr>
                    <td>Mobile</td>
                    <td><input name="mobile" value={form.mobile} onChange={handleChange} /></td>
                  </tr>

                  <tr>
                    <td>Gender</td>
                    <td><input name="gender" value={form.gender} onChange={handleChange} /></td>
                  </tr>

                  <tr>
                    <td>Language</td>
                    <td><input name="language" value={form.language} onChange={handleChange} /></td>
                  </tr>

                  <tr>
                    <td>Occupation</td>
                    <td><input name="occupation" value={form.occupation} onChange={handleChange} /></td>
                  </tr>

                  <tr>
                    <td>City</td>
                    <td><input name="city" value={form.city} onChange={handleChange} /></td>
                  </tr>

                  <tr>
                    <td>State</td>
                    <td><input name="state" value={form.state} onChange={handleChange} /></td>
                  </tr>

                  <tr>
                    <td>Pincode</td>
                    <td><input name="pincode" value={form.pincode} onChange={handleChange} /></td>
                  </tr>

                  <tr>
                    <td>Profile Image</td>
                    <td><input name="ProfilePic" value={form.ProfilePic} onChange={handleChange} /></td>
                  </tr>

                  <tr>
                    <td>Old Password</td>
                    <td>
                      <input
                        type="password"
                        name="oldPassword"
                        value={form.oldPassword}
                        onChange={handleChange}
                      />
                    </td>
                  </tr>

                  <tr>
                    <td>New Password</td>
                    <td>
                      <input
                        type="password"
                        name="newPassword"
                        value={form.newPassword}
                        onChange={handleChange}
                      />
                    </td>
                  </tr>

                </tbody>
              </table>

              <button className="save-btn" onClick={saveProfile}>
                Save Changes
              </button>

            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default Profile;