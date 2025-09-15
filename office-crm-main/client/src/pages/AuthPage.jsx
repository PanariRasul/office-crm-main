const handleAuth = async (e) => {
    e.preventDefault();

    if (isLogin) {
        // Login flow with backend
        try {
            const res = await fetch("http://localhost:5000/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();
            if (res.ok) {
                localStorage.setItem("token", data.token); // save JWT token
                login(email, "employee"); // update AuthContext
                navigate("/dashboard");
            } else {
                alert(data.error);
            }
        } catch (err) {
            console.error(err);
        }
    } else {
        // Signup flow with backend
        try {
            const res = await fetch("http://localhost:5000/api/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, email, password }),
            });

            const data = await res.json();
            if (res.ok) {
                alert("Account created successfully! Please login.");
                setIsLogin(true);
            } else {
                alert(data.error);
            }
        } catch (err) {
            console.error(err);
        }
    }
};
