import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function Profile() {
  const router = useRouter();

  const [profile, setProfile] = useState({
    name: "",
    gender: "",
    height: "",
    weight: "",
    bodyType: "",
    skinTone: "",
    hairColor: "",
    styles: [],
    location: ""
  });

  useEffect(() => {
    const user = localStorage.getItem("authUser");
    if (!user) router.push("/");
  }, []);

  const handleSave = () => {
    localStorage.setItem("userProfile", JSON.stringify(profile));
    alert("Profile saved ✅");
  };

  const toggleStyle = (style) => {
    setProfile((prev) => ({
      ...prev,
      styles: prev.styles.includes(style)
        ? prev.styles.filter((s) => s !== style)
        : [...prev.styles, style],
    }));
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Create Profile</h2>

      <input placeholder="Name"
        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
      /><br /><br />

      <input placeholder="Gender"
        onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
      /><br /><br />

      <input placeholder="Height (cm)"
        onChange={(e) => setProfile({ ...profile, height: e.target.value })}
      /><br /><br />

      <input placeholder="Weight (kg)"
        onChange={(e) => setProfile({ ...profile, weight: e.target.value })}
      /><br /><br />

      <input placeholder="Body Type"
        onChange={(e) => setProfile({ ...profile, bodyType: e.target.value })}
      /><br /><br />

      <input placeholder="Skin Tone"
        onChange={(e) => setProfile({ ...profile, skinTone: e.target.value })}
      /><br /><br />

      <input placeholder="Hair Color"
        onChange={(e) => setProfile({ ...profile, hairColor: e.target.value })}
      /><br /><br />

      <p>Style Preferences</p>
      {["Casual", "Formal", "Ethnic", "Sporty"].map((s) => (
        <button key={s} onClick={() => toggleStyle(s)}>
          {s}
        </button>
      ))}

      <br /><br />

      <input placeholder="Location / Timezone"
        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
      /><br /><br />

      <button onClick={handleSave}>Save Profile</button>
    </div>
  );
}
