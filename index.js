import { useState } from "react";
import { useRouter } from "next/router";

export default function Auth() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    if (!email) {
      alert("Enter email");
      return;
    }

    const user = {
      id: crypto.randomUUID(),
      email: email,
      token: "demo-jwt-token"
    };

    localStorage.setItem("authUser", JSON.stringify(user));
    router.push("/profile");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>AI Fashion Stylist</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login / Sign up</button>

      <br /><br />

      <button disabled>Continue with Google</button>
      <button disabled>Continue with Apple</button>
    </div>
  );
}
