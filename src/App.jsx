import React, { useState, useContext, createContext, useEffect } from "react";
import "./App.css";
import img1 from './assets/construction.png';
import img2 from './assets/remodel.png';
import img3 from './assets/electrical.png';
import img4 from './assets/plumbing.png';

const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
	const [theme, setTheme] = useState("light");
	return (
		<ThemeContext.Provider value={{ theme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
};

const Website = () => {
	const { theme, setTheme } = useContext(ThemeContext);
	const [showServices, setShowServices] = useState(true);
	const [feedback, setFeedback] = useState("");
	const [selectedService, setSelectedService] = useState("");
	const [date, setDate] = useState("");
	const [message, setMessage] = useState("");
	const [formData, setFormData] = useState({ username: "", password: "", service: "construction" });
	const [isLoggedIn, setIsLoggedIn] = useState(false);
	const [role, setRole] = useState("customer");

	useEffect(() => {
		document.title = role === "admin" ? "Admin Dashboard" : "Customer Dashboard";
	}, [role]);

	const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
	const handleSubmit = (e) => { e.preventDefault(); setIsLoggedIn(true); };

	return (
		<div className={theme === "light" ? "light main-container" : "dark main-container"}>


			<header>
				<p>Theme: {theme}</p>
				<button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>Toggle Theme</button>

				<h1>ABC COMPANY</h1>
				<h4>WHERE WE BUILD AND REMODEL HOUSES WITH TRUST, ALONG WITH ELECTRICAL REPAIR AND PLUMBING SERVICES</h4>

				<a href="#home">Home</a> &nbsp;&nbsp;&nbsp;
				<a href="#services">Services</a>&nbsp;&nbsp;&nbsp;
				<a href="#login">Login</a>&nbsp;&nbsp;&nbsp;
				<a href="#book">Bookings</a>&nbsp;&nbsp;&nbsp;
				<a href="#feedback">Feedback</a>
			</header>


			<div>
				<br />
				<h2>Welcome to ABC Construction</h2>
				<p>ABC Construction, Repair and Services is your trusted partner for building, maintaining, and improving your home. We are committed to delivering high-quality workmanship, reliable service, and complete customer satisfaction. Whether you are planning a new construction project or need quick repair services, our experienced team is here to help you at every step.</p>
				<br />
			</div>


			<div className="services-container">

				<div className="service-box">
					<h1 onMouseOver={(e) => { e.target.style.color = "red"; e.target.style.textDecoration = "underline"; }} onMouseOut={(e) => { e.target.style.color = "black"; e.target.style.textDecoration = "none"; }}>Construction</h1>
					<img src={img1} alt="construction" />
					<p>We provide complete construction solutions from planning to execution, ensuring high-quality materials and skilled workmanship. Our team focuses on building structures that are strong, durable, and designed to meet modern standards while maintaining safety and efficiency.</p>
				</div>

				<div className="service-box">
					<h1 onMouseOver={(e) => { e.target.style.color = "red"; e.target.style.textDecoration = "underline"; }} onMouseOut={(e) => { e.target.style.color = "black"; e.target.style.textDecoration = "none"; }}>Remodelling</h1>
					<img src={img2} alt="remodel" />
					<p>Our remodelling services are designed to enhance the beauty and functionality of your home. From interior redesign to full renovation, we provide creative and modern solutions that improve space utilization and give your home a fresh and elegant look.</p>
				</div>

				<div className="service-box">
					<h1 onMouseOver={(e) => { e.target.style.color = "red"; e.target.style.textDecoration = "underline"; }} onMouseOut={(e) => { e.target.style.color = "black"; e.target.style.textDecoration = "none"; }}>Electrical</h1>
					<img src={img3} alt="electrical" />
					<p>We offer reliable electrical services including wiring, installation, and repair of electrical systems. Our experienced electricians ensure all work is carried out safely and efficiently, providing dependable and long-lasting solutions for your home or office.</p>
				</div>

				<div className="service-box">
					<h1 onMouseOver={(e) => { e.target.style.color = "red"; e.target.style.textDecoration = "underline"; }} onMouseOut={(e) => { e.target.style.color = "black"; e.target.style.textDecoration = "none"; }}>Plumbing</h1>
					<img src={img4} alt="plumbing" />
					<p>Our plumbing services include leak repairs, pipe installation, and drainage maintenance. We ensure quick response and effective solutions to prevent water damage and maintain smooth water flow systems in your home or workplace.</p>
				</div>

			</div>
			<br/>

			<div className="info-box">

				<h2>
					Service Details
					&nbsp;
					<button onClick={() => setShowServices(!showServices)}>
						{showServices ? "Hide" : "Show"}
					</button>
				</h2>

				{showServices && (
					<div className="services-container">
						{[
							{ id: 1, name: "Construction", features: ["Building houses", "Site planning", "Material supply", "Foundation work", "Structural design", "Safety management"] },
							{ id: 2, name: "Remodelling", features: ["Interior design", "Renovation", "Painting", "Furniture layout", "Space optimization", "Modern upgrades"] },
							{ id: 3, name: "Electrical", features: ["Wiring installation", "Appliance repair", "Lighting setup", "Power backup setup", "Switchboard fixing", "Safety inspection"] },
							{ id: 4, name: "Plumbing", features: ["Pipe fixing", "Leak repair", "Drain cleaning", "Water tank setup", "Bathroom fittings", "Pipeline maintenance"] }
						].map(service => (
							<div key={service.id} className="info-service-box">
								<h3>{service.name}</h3>
								<ul>
									{service.features.map((feature, index) => (
										<li key={index}>{feature}</li>
									))}
								</ul>
							</div>
						))}
					</div>
				)}

			</div>
			<br/>

			<div className="form-box">
				{!isLoggedIn ? (
					<div>
						<h2>Login as {role === "admin" ? "Admin" : "Customer"} <button onClick={() => setRole(role === "admin" ? "customer" : "admin")}>Switch Role</button></h2>

						<form onSubmit={handleSubmit}>
							<label>Username:</label><br />
							<input type="text" name="username" value={formData.username} onChange={handleChange} placeholder="Username" /><br /><br />

							<label>Password:</label><br />
							<input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" /><br /><br />

							<label>Choose Service:</label><br />
							<select name="service" value={formData.service} onChange={handleChange}>
								<option>Construction</option>
								<option>Remodelling</option>
								<option>Electrical</option>
								<option>Plumbing</option>
							</select><br /><br />

							<button type="submit">Login</button>
						</form>
					</div>
				) : (
					<div>
						<h2>Welcome {formData.username}</h2>
						<p>Selected Service: {formData.service}</p>
						{role === "admin" ? <p>Admin Dashboard</p> : <p>Customer Dashboard</p>}
						<button onClick={() => setIsLoggedIn(false)}>Logout</button>
					</div>
				)}
			</div>
			

			<div className="form-box">
				<h2>Book Services</h2>

				<label>Choose Your Service(s):</label><br />
				<label><input type="checkbox" /> Construction</label><br />
				<label><input type="checkbox" /> Remodelling</label><br />
				<label><input type="checkbox" /> Electrical</label><br />
				<label><input type="checkbox" /> Plumbing</label><br /><br />

				<label>Choose Booking Date:</label><br />
				<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /><br /><br />

				<button onClick={() => setMessage(`Booking confirmed on ${date}`)}>Book Service</button>

				<p>{message}</p>
			</div>


			<div className="form-box">
				<h2>Feedback</h2>

				<form onSubmit={(e) => { e.preventDefault(); alert(`Thank you! Feedback recorded for ${selectedService}`); }}>
					<label>Choose Service:</label><br />
					<label><input type="radio" name="service" value="Construction" onChange={(e) => setSelectedService(e.target.value)} /> Construction</label><br />
					<label><input type="radio" name="service" value="Remodelling" onChange={(e) => setSelectedService(e.target.value)} /> Remodelling</label><br />
					<label><input type="radio" name="service" value="Electrical" onChange={(e) => setSelectedService(e.target.value)} /> Electrical</label><br />
					<label><input type="radio" name="service" value="Plumbing" onChange={(e) => setSelectedService(e.target.value)} /> Plumbing</label><br /><br />

					<label>Feedback:</label><br />
					<textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Type feedback here"></textarea>

					<p>{feedback}</p>

					<button type="submit">Submit</button>
				</form>
			</div>


			<footer>
				<h4>CONTACT US</h4>
				<p>PHONE: 9999XXXX00</p>
				<p>EMAIL: abccompany@gmail.com</p>
				<p>&copy; ABC COMPANY</p>
			</footer>

		</div>
	);
};

export default function App() {
	return (
		<ThemeProvider>
			<Website />
		</ThemeProvider>
	);
}