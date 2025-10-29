import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Scan from './Scan';
import Donate from './Donate';
import './App.css';

// load secret from environment (do NOT commit .env)
const SECRET_KEY = process.env.REACT_APP_SECRET_KEY || '';

// SVG QR code icon component
const QRCodeIcon = ({ className = "", style = {} }) => (
	<svg
		className={className}
		style={style}
		width="20"
		height="20"
		viewBox="0 0 20 20"
		fill="none"
		aria-label="QR code"
		xmlns="http://www.w3.org/2000/svg"
	>
		<rect x="2" y="2" width="6" height="6" rx="1" fill="#a259ff"/>
		<rect x="12" y="2" width="6" height="6" rx="1" fill="#a259ff"/>
		<rect x="2" y="12" width="6" height="6" rx="1" fill="#a259ff"/>
		<rect x="14" y="14" width="2" height="2" rx="0.5" fill="#a259ff"/>
		<rect x="12" y="12" width="2" height="2" rx="0.5" fill="#a259ff"/>
		<rect x="16" y="12" width="2" height="2" rx="0.5" fill="#a259ff"/>
		<rect x="12" y="16" width="2" height="2" rx="0.5" fill="#a259ff"/>
	</svg>
);

// Dashboard sidebar component
function DashboardSidebar({ navigate }) {
	return (
		<div className="sidebar">
			{/* Logo section */}
			<div className="sidebar-logo">
				<div className="sidebar-logo-icon">S</div>
				<span className="sidebar-logo-text">SORTYX</span>
			</div>
			{/* Navigation */}
			<ul className="sidebar-nav">
				<li onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
					<span className="sidebar-icon"><span role="img" aria-label="home">🏠</span></span>
					Home
				</li>
				<li onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
					<span className="sidebar-icon"><span role="img" aria-label="dashboard">📊</span></span>
					Dashboard
				</li>
				<li onClick={() => navigate('/scan')} style={{ cursor: 'pointer' }}>
					<span className="sidebar-icon"><QRCodeIcon /></span>
					Scan
				</li>
				<li onClick={() => navigate('/rewards')} style={{ cursor: 'pointer' }}>
					<span className="sidebar-icon"><span role="img" aria-label="rewards">🎁</span></span>
					Rewards
				</li>
				<li onClick={() => navigate('/donate')} style={{ cursor: 'pointer' }} className="sidebar-active">
					<span className="sidebar-icon"><span role="img" aria-label="donate">💜</span></span>
					Donate
				</li>
				<li>
					<span className="sidebar-icon"><span role="img" aria-label="profile">👤</span></span>
					Profile
				</li>
				<li onClick={() => navigate('/admin')} style={{ cursor: 'pointer' }}>
					<span className="sidebar-icon"><span role="img" aria-label="admin">🛡️</span></span>
					Admin Panel
				</li>
				
			</ul>
			{/* User info */}
			
		</div>
	);
}

// Add missing DashboardLayout, Home, and Profile components
function DashboardLayout({ children }) {
	const navigate = useNavigate();
	return (
		<div className="dashboard">
			<DashboardSidebar navigate={navigate} />
			<div className="main-content">{children}</div>
		</div>
	);
}

function Home() {
	return (
		<div style={{ padding: 32 }}>
			<h2>Home</h2>
			<p>Welcome to Sortyx! Use the sidebar to navigate.</p>
		</div>
	);
}

/*function Profile() {
	return (
		<div style={{ padding: 32 }}>
			<h2>Profile</h2>
			<div>Name: ranivenkat79</div>
			<div>Email: ranivenkat79@email.com</div>
		</div>
	);
}*/

// Main landing page
function Landing() {
	const navigate = useNavigate();
	// Button click handlers
	const handleQuickScan = () => {
		navigate('/scan');
	};
	const handleEarnPoints = () => {
		alert('Earn Points clicked');
	};
	const handleGetRewards = () => {
		navigate('/rewards'); // <-- Connect Get Rewards to Rewards page
	};
	const handleGiveBack = () => {
		alert('Give Back clicked');
	};
	const handleGetStarted = () => {
		navigate('/dashboard');
	};

	return (
		<div className="app">
			<div className="container">
				{/* Logo */}
				<div className="logo">
					<div className="icon" style={{ fontSize: 48, color: "#a259ff" }}>★</div>
					<h1 className="title">SORTYX</h1>
					<p className="subtitle">Smart Recycling Rewards</p>
					<p className="description">Scan. Earn. Make a difference.</p>
				</div>

				{/* Action Buttons */}
				<div className="actions">
					<button className="action-btn" onClick={handleQuickScan}>Quick Scan</button>
					<button className="action-btn" onClick={handleEarnPoints}>Earn Points</button>
					<button className="action-btn" onClick={handleGetRewards}>Get Rewards</button>
					<button className="action-btn" onClick={handleGiveBack}>Donate</button>
				</div>

				{/* Get Started */}
				<button className="get-started" onClick={handleGetStarted}>Get Started →</button>

				{/* Bottom Icons */}
				<div className="bottom-nav">
				
					<span role="img" aria-label="scan"></span>
					<span role="img" aria-label="leaf"></span>
				</div>
			</div>
		</div>
	);
}

function App() {
	// Replace with actual user email from auth
	const userEmail = "ranivenkat79@email.com";
	const [points, setPoints] = useState({ current: 0, total: 0, redeemed: 0 });
	const [co2Saved, setCo2Saved] = useState(0);
	const [history, setHistory] = useState([]);
	const [isLoggedIn, setIsLoggedIn] = useState(false);

	// Poll user data every 5 seconds for real-time updates
	useEffect(() => {
		const fetchUser = async () => {
			const res = await fetch(`/api/users/${userEmail}`);
			if (res.ok) {
				const data = await res.json();
				setPoints({
					current: data.points,
					total: data.totalPoints,
					redeemed: data.redeemedPoints
				});
				setCo2Saved(data.co2Saved);
				setHistory(data.history || []);
			}
		};
		fetchUser();
		const interval = setInterval(fetchUser, 5000);
		return () => clearInterval(interval);
	}, [userEmail]);

	const handlePointsUpdate = (points, co2, hist) => {
		setPoints(points);
		setCo2Saved(co2);
		setHistory(hist);
	};

	return (
		<Router>
			<Routes>
				<Route path="/" element={<Landing />} />
				<Route path="/login" element={<LoginPage onLogin={() => setIsLoggedIn(true)} />} />
				<Route path="/signup" element={<SignupPage />} />
				<Route path="/scan" element={<Scan userEmail={userEmail} onPointsUpdate={handlePointsUpdate} />} />
				<Route path="/dashboard" element={
					<DashboardPointsPage points={points} co2Saved={co2Saved} history={history} />
				} />
				<Route path="/donate" element={<DonatePage />} />
				<Route path="/rewards" element={<RewardsPage />} />
				<Route path="/admin" element={<AdminPanel />} />
				{/* ...existing code... */}
			</Routes>
		</Router>
	);
}

// Add this component definition:
function DashboardDonatePage({ points }) {
	const navigate = useNavigate();
	return (
		<div className="dashboard">
			<DashboardSidebar navigate={navigate} />
			<div className="main-content">
				<h2 style={{ fontWeight: 700, marginTop: 0 }}>Donate Points</h2>
				<div style={{ margin: "18px 0 8px 0" }}>
					<strong>Your Balance:</strong> <span style={{color: "#a259ff"}}>★ {points.current} points</span>
				</div>
				<p>Make a difference with your earned points. Every point counts towards a better future.</p>
			</div>
		</div>
	);
}

function DashboardMainPage() {
	const navigate = useNavigate();
	// Example data, replace with real user data as needed
	const points = 0;
	const level = 1;
	const nextLevel = 100;
	const co2 = 0;
	const plastic = 0;
	const water = 0;
	const [tab, setTab] = useState('overview');

	return (
		<div style={{ background: '#fafbfc', minHeight: '100vh' }}>
			<div style={{
				background: 'linear-gradient(90deg, #2ecc71 0%, #16a085 100%)',
				color: '#fff',
				padding: '32px 40px 24px 40px',
				borderRadius: '0 0 24px 24px',
				position: 'relative'
			}}>
				<div style={{ fontSize: 28, fontWeight: 700 }}>Sortyx Dashboard</div>
				<div style={{ marginTop: 8, fontSize: 16 }}>Level {level} Eco Warrior</div>
				<div style={{ display: 'flex', alignItems: 'center', marginTop: 18 }}>
					<div style={{
						width: 56, height: 56, borderRadius: '50%',
						background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 18
					}}>
						<span role="img" aria-label="earth" style={{ fontSize: 32 }}>🌍</span>
					</div>
					<div>
						<div style={{ fontSize: 32, fontWeight: 700 }}>{points} Points</div>
						<div style={{ fontSize: 14, marginTop: 2 }}>
							<div style={{
								background: '#fff', borderRadius: 8, height: 8, width: 180, marginBottom: 4, overflow: 'hidden'
							}}>
								<div style={{
									background: '#27ae60',
									width: `${Math.min(points / nextLevel * 100, 100)}%`,
									height: '100%'
								}} />
							</div>
							<span style={{ color: '#e0f7ef' }}>{points} / {nextLevel} to Level {level + 1}</span>
						</div>
					</div>
				</div>
				<button style={{
					position: 'absolute', top: 24, right: 32, background: 'none', border: 'none', color: '#fff', fontSize: 28, cursor: 'pointer'
				}} title="Close">&times;</button>
			</div>
			<div style={{
				display: 'flex',
				borderBottom: '1px solid #e0e0e0',
				background: '#fff',
				marginTop: 0,
				paddingLeft: 40
			}}>
				{['overview', 'environmental', 'rewards'].map(t => (
					<div
						key={t}
						onClick={() => setTab(t)}
						style={{
							padding: '16px 28px',
							cursor: 'pointer',
							borderBottom: tab === t ? '3px solid #27ae60' : 'none',
							color: tab === t ? '#27ae60' : '#333',
							fontWeight: tab === t ? 600 : 400,
							fontSize: 16
						}}
					>
						{t === 'overview' && 'Overview'}
						{t === 'environmental' && 'Environmental Impact'}
						{t === 'rewards' && 'Rewards'}
					</div>
				))}
			</div>
			<div style={{ padding: '32px 40px', display: 'flex', gap: 32 }}>
				<div style={{
					background: '#fff',
					borderRadius: 16,
					padding: 24,
					flex: 1,
					boxShadow: '0 2px 8px #0001'
				}}>
					<div style={{ fontWeight: 700, fontSize: 20, marginBottom: 16 }}>Points Summary</div>
					<div style={{ fontSize: 16, marginBottom: 10 }}>Current Points <span style={{ float: 'right', fontWeight: 600 }}>{points}</span></div>
					<div style={{ fontSize: 16, marginBottom: 10 }}>Current Level <span style={{ float: 'right', fontWeight: 600 }}>{level}</span></div>
					<div style={{ fontSize: 16 }}>Next Level <span style={{ float: 'right', fontWeight: 600 }}>{nextLevel} points</span></div>
				</div>
				<div style={{
					background: '#fff',
					borderRadius: 16,
					padding: 24,
					flex: 1,
					boxShadow: '0 2px 8px #0001'
				}}>
					<div style={{ fontWeight: 700, fontSize: 20, marginBottom: 16 }}>Environmental Highlights</div>
					<div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
						<span style={{
							background: '#eafaf1', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 14
						}}>
							<span role="img" aria-label="tree" style={{ fontSize: 22 }}>🌲</span>
						</span>
						<div>
							<div style={{ fontSize: 15 }}>CO₂ Saved</div>
							<div style={{ fontWeight: 600 }}>{co2} kg</div>
						</div>
					</div>
					<div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
						<span style={{
							background: '#eafaf1', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 14
						}}>
							<span role="img" aria-label="plastic" style={{ fontSize: 22 }}>🧴</span>
						</span>
						<div>
							<div style={{ fontSize: 15 }}>Plastic Saved</div>
							<div style={{ fontWeight: 600 }}>{plastic} kg</div>
						</div>
					</div>
					<div style={{ display: 'flex', alignItems: 'center' }}>
						<span style={{
							background: '#eafaf1', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 14
						}}>
							<span role="img" aria-label="water" style={{ fontSize: 22 }}>💧</span>
						</span>
						<div>
							<div style={{ fontSize: 15 }}>Water Saved</div>
							<div style={{ fontWeight: 600 }}>{water} L</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

function DonatePage() {
	const [search, setSearch] = useState('');
	// Example user data, replace with real data if available
	const points = 0;
	const level = 1;
	const nextLevel = 100;

	const charities = [
		{
			id: 1,
			name: 'Dog Charity',
			description: 'Support stray and abandoned dogs with food and shelter.',
			image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
			link: 'https://www.dogcharity.org/'
		},
		{
			id: 2,
			name: 'Red Cross Charity',
			description: 'Help the Red Cross provide disaster relief and health services.',
			image: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png',
			link: 'https://www.redcross.org/'
		},
		{
			id: 3,
			name: 'Old Age Home Charity',
			description: 'Bring comfort and care to the elderly in need.',
			image: 'https://cdn-icons-png.flaticon.com/512/1047/1047711.png',
			link: 'https://www.oldagehome.org/'
		}
	];

	const filtered = charities.filter(c =>
		c.name.toLowerCase().includes(search.toLowerCase()) ||
		c.description.toLowerCase().includes(search.toLowerCase())
	);

	return (
		<div className="dashboard">
			{/* Points summary bar at the top (now purple) */}
			<div style={{
				background: '#a259ff',
				color: '#fff',
				borderRadius: 16,
				padding: '20px 32px 20px 32px',
				margin: '32px 32px 0 32px',
				display: 'flex',
				alignItems: 'center',
				minWidth: 320,
				maxWidth: 520
			}}>
				<div>
					<div style={{ fontSize: 18, marginBottom: 6 }}>Level {level} Eco Warrior</div>
					<div style={{ display: 'flex', alignItems: 'center' }}>
						<span style={{
							width: 44, height: 44, borderRadius: '50%',
							background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 16
						}}>
							<span role="img" aria-label="earth" style={{ fontSize: 26 }}>🌍</span>
						</span>
						<div>
							<div style={{ fontSize: 28, fontWeight: 700 }}>{points} Points</div>
							<div style={{
								background: '#fff', borderRadius: 8, height: 8, width: 140, margin: '8px 0 4px 0', overflow: 'hidden'
							}}>
								<div style={{
									background: '#a259ff',
									width: `${Math.min(points / nextLevel * 100, 100)}%`,
									height: '100%'
								}} />
							</div>
							<span style={{ color: '#e0d7fa', fontSize: 13 }}>{points} / {nextLevel} to Level {level + 1}</span>
						</div>
					</div>
				</div>
			</div>
			<div className="main-content" style={{ padding: 32 }}>
				{/* Remove the Donate Banner image */}
				{/* <div style={{ textAlign: 'center', marginBottom: 16 }}>
					<img
						src="C:\Users\luthi\AppData\Roaming\Code\User\workspaceStorage\vscode-chat-images\image-1760610883063.png"
						alt="Donate Banner"
						style={{ width: 120, height: 120, objectFit: 'cover', borderRadius: 16, marginBottom: 8 }}
					/>
				</div> */}
				<h2 style={{ marginBottom: 18, textAlign: 'center' }}>Donate to a Charity</h2>
				<div style={{ display: 'flex', gap: 16, marginBottom: 18 }}>
					<input
						type="text"
						placeholder="Search charities..."
						value={search}
						onChange={e => setSearch(e.target.value)}
						style={{
							padding: 8,
							borderRadius: 8,
							border: '1px solid #ccc',
							minWidth: 180
						}}
					/>
				</div>
				<div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
					{filtered.map(charity => (
						<div key={charity.id} style={{
							background: '#fff',
							borderRadius: 14,
							boxShadow: '0 2px 8px #0001',
							padding: 20,
							width: 260,
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center'
						}}>
							<img src={charity.image} alt={charity.name} style={{ width: 64, height: 64, marginBottom: 12 }} />
							<div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>{charity.name}</div>
							<div style={{ color: '#666', fontSize: 14, marginBottom: 10, textAlign: 'center' }}>{charity.description}</div>
							<a
								href={charity.link}
								target="_blank"
								rel="noopener noreferrer"
								style={{
									background: '#a259ff',
									color: '#fff',
									padding: '8px 22px',
									borderRadius: 18,
									textDecoration: 'none',
									fontWeight: 600,
									marginTop: 8
								}}
							>
								Donate
							</a>
						</div>
					))}
					{filtered.length === 0 && (
						<div style={{ color: '#888', fontSize: 16, marginTop: 32 }}>No charities found.</div>
					)}
				</div>
			</div>
		</div>
	);
}

function SignupPage() {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [isAdmin, setIsAdmin] = useState(false);
	const [error, setError] = useState('');
	const [success, setSuccess] = useState('');
	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError('');
		setSuccess('');
		if (password.length < 6) {
			setError('Password must be at least 6 characters.');
			return;
		}
		if (password !== confirmPassword) {
			setError('Passwords do not match.');
			return;
		}
		try {
			const res = await fetch('http://localhost:5000/api/auth/register', { // <-- use full backend URL
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, email, password, confirmPassword, role: isAdmin ? 'admin' : 'member' })
			});
			const data = await res.json();
			if (res.ok) {
				setSuccess('Account created! You can now sign in.');
				setTimeout(() => navigate('/login'), 1200);
			} else {
				setError(data.message || 'Registration failed');
			}
		} catch {
			setError('Network error');
		}
	};

	return (
		<div style={{
			minHeight: '100vh',
			background: 'rgba(0,0,0,0.05)',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center'
		}}>
			<form onSubmit={handleSubmit} style={{
				background: '#fff',
				borderRadius: 18,
				padding: 36,
				width: 370,
				boxShadow: '0 4px 32px #0002',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center'
			}}>
				<div style={{
					width: 64, height: 64, borderRadius: '50%',
					background: 'linear-gradient(135deg, #2ecc71 0%, #16a085 100%)',
					display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18
				}}>
					<span role="img" aria-label="plant" style={{ fontSize: 38 }}>🌱</span>
				</div>
				<h2 style={{ margin: 0, fontWeight: 700 }}>Join Sortyx</h2>
				<div style={{ color: '#444', margin: '8px 0 22px 0', fontSize: 16 }}>Start your eco-friendly journey today</div>
				<div style={{ width: '100%', marginBottom: 16 }}>
					<label style={{ fontWeight: 500, fontSize: 14 }}>Display Name</label>
					<input
						type="text"
						required
						placeholder="Enter your name"
						value={name}
						onChange={e => setName(e.target.value)}
						style={{
							width: '100%', padding: 12, borderRadius: 8, border: '1px solid #eee', marginTop: 6, fontSize: 15
						}}
					/>
				</div>
				<div style={{ width: '100%', marginBottom: 16 }}>
					<label style={{ fontWeight: 500, fontSize: 14 }}>Email Address</label>
					<input
						type="email"
						required
						placeholder="Enter your email"
						value={email}
						onChange={e => setEmail(e.target.value)}
						style={{
							width: '100%', padding: 12, borderRadius: 8, border: '1px solid #eee', marginTop: 6, fontSize: 15
						}}
					/>
				</div>
				<div style={{ width: '100%', marginBottom: 16 }}>
					<label style={{ fontWeight: 500, fontSize: 14 }}>Password</label>
					<input
						type="password"
						required
						placeholder="Create a password (min 6 characters)"
						value={password}
						onChange={e => setPassword(e.target.value)}
						style={{
							width: '100%', padding: 12, borderRadius: 8, border: '1px solid #eee', marginTop: 6, fontSize: 15
						}}
					/>
				</div>
				<div style={{ width: '100%', marginBottom: 16 }}>
					<label style={{ fontWeight: 500, fontSize: 14 }}>Confirm Password</label>
					<input
						type="password"
						required
						placeholder="Confirm your password"
						value={confirmPassword}
						onChange={e => setConfirmPassword(e.target.value)}
						style={{
							width: '100%', padding: 12, borderRadius: 8, border: '1px solid #eee', marginTop: 6, fontSize: 15
						}}
					/>
				</div>
				<div style={{ width: '100%', marginBottom: 18, display: 'flex', alignItems: 'center' }}>
					<input
						type="checkbox"
						checked={isAdmin}
						onChange={e => setIsAdmin(e.target.checked)}
						style={{ marginRight: 8 }}
					/>
					<label style={{ fontSize: 14 }}>Sign up as admin</label>
				</div>
				{error && <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>}
				{success && <div style={{ color: 'green', marginBottom: 10 }}>{success}</div>}
				<button type="submit" style={{
					width: '100%',
					padding: 14,
					borderRadius: 10,
					background: 'linear-gradient(90deg, #2ecc71 0%, #16a085 100%)',
					color: '#fff',
					fontWeight: 700,
					fontSize: 18,
					border: 'none',
					marginBottom: 18,
					cursor: 'pointer'
				}}>
					Create Account
				</button>
				<div
					style={{ color: '#2ecc71', fontWeight: 500, marginBottom: 8, cursor: 'pointer' }}
					onClick={() => navigate('/login')}
				>
					Already have an account? Sign in
				</div>
				<div style={{ color: '#888', cursor: 'pointer' }} onClick={() => navigate('/')}>Cancel</div>
			</form>
		</div>
	);
}

function LoginPage({ onLogin }) {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError('');
		try {
			const res = await fetch('http://localhost:5000/api/auth/login', { // <-- use full backend URL
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email, password })
			});
			const data = await res.json();
			if (res.ok) {
				onLogin(data);
				navigate('/dashboard');
			} else {
				setError(data.message || 'Login failed');
			}
		} catch {
			setError('Network error');
		}
	};

	return (
		<div style={{
			minHeight: '100vh',
			background: 'rgba(0,0,0,0.5)',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center'
		}}>
			<form onSubmit={handleSubmit} style={{
				background: '#fff',
				borderRadius: 18,
				padding: 36,
				width: 370,
				boxShadow: '0 4px 32px #0002',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center'
			}}>
				<div style={{
					width: 64, height: 64, borderRadius: '50%',
					background: 'linear-gradient(135deg, #2ecc71 0%, #16a085 100%)',
					display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18
				}}>
					<span role="img" aria-label="earth" style={{ fontSize: 38 }}>🌍</span>
				</div>
				<h2 style={{ margin: 0, fontWeight: 700 }}>Welcome Back</h2>
				<div style={{ color: '#555', margin: '8px 0 22px 0', fontSize: 16 }}>Sign in to continue your eco journey</div>
				<div style={{ width: '100%', marginBottom: 16 }}>
					<label style={{ fontWeight: 500, fontSize: 14 }}>Email Address</label>
					<input
						type="email"
						required
						placeholder="Enter your email"
						value={email}
						onChange={e => setEmail(e.target.value)}
						style={{
							width: '100%', padding: 12, borderRadius: 8, border: '1px solid #eee', marginTop: 6, fontSize: 15
						}}
					/>
				</div>
				<div style={{ width: '100%', marginBottom: 18 }}>
					<label style={{ fontWeight: 500, fontSize: 14 }}>Password</label>
					<input
						type="password"
						required
						placeholder="Enter your password"
						value={password}
						onChange={e => setPassword(e.target.value)}
						style={{
							width: '100%', padding: 12, borderRadius: 8, border: '1px solid #eee', marginTop: 6, fontSize: 15
						}}
					/>
				</div>
				{error && <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>}
				<button type="submit" style={{
					width: '100%',
					padding: 14,
					borderRadius: 10,
					background: 'linear-gradient(90deg, #2ecc71 0%, #16a085 100%)',
					color: '#fff',
					fontWeight: 700,
					fontSize: 18,
					border: 'none',
					marginBottom: 18,
					cursor: 'pointer'
				}}>
					Sign In
				</button>
				<div style={{ color: '#2ecc71', fontWeight: 500, marginBottom: 8, cursor: 'pointer' }}
					onClick={() => navigate('/signup')}
				>
					Don't have an account? Sign up
				</div>
				<div style={{ color: '#888', cursor: 'pointer' }} onClick={() => navigate('/')}>Cancel</div>
			</form>
		</div>
	);
}

function RewardsPage() {
	// Add points, level, nextLevel variables to fix the error
	const points = 0;
	const level = 1;
	const nextLevel = 100;

	// Example reward data (replace with backend/API data)
	const [category, setCategory] = useState('All');
	const [search, setSearch] = useState('');
	const rewards = [
		{
			id: 1,
			name: 'Amazon E-Gift Card',
			description: 'Redeem for an Amazon e-gift card.',
			category: 'Vouchers',
			image: 'https://cdn-icons-png.flaticon.com/512/5968/5968982.png',
			points: 500,
			link: 'https://www.amazon.com/gc/redeem'
		},
		{
			id: 2,
			name: 'Eco Donation',
			description: 'Donate to plant a tree in your name.',
			category: 'Eco',
			image: 'https://cdn-icons-png.flaticon.com/512/427/427735.png',
			points: 300,
			link: 'https://onetreeplanted.org/'
		},
		{
			id: 3,
			name: 'Online Yoga Class',
			description: 'Free pass to a live online yoga session.',
			category: 'Experiences',
			image: 'https://cdn-icons-png.flaticon.com/512/1048/1048953.png',
			points: 200,
			link: 'https://www.yogaclasses.com/'
		}
		// ...add more rewards as needed
	];

	const categories = ['All', 'Vouchers', 'Eco', 'Experiences'];

	const filtered = rewards.filter(r =>
		(category === 'All' || r.category === category) &&
		(r.name.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase()))
	);

	const navigate = useNavigate();

	return (
		<div className="dashboard">
			<DashboardSidebar navigate={navigate} />
			{/* Points summary bar at the top, above main content */}
			<div style={{
				background: '#a259ff',
				color: '#fff',
				borderRadius: 16,
				padding: '18px 32px',
				margin: '32px 32px 0 32px',
				display: 'flex',
				alignItems: 'center',
				maxWidth: 420
			}}>
				<div>
					<div style={{ fontSize: 18, marginBottom: 6 }}>Level {level} Eco Warrior</div>
					<div style={{ display: 'flex', alignItems: 'center' }}>
						<span style={{
							width: 44, height: 44, borderRadius: '50%',
							background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 16
						}}>
							<span role="img" aria-label="earth" style={{ fontSize: 26 }}>🌍</span>
						</span>
						<div>
							<div style={{ fontSize: 28, fontWeight: 700 }}>{points} Points</div>
							<div style={{
								background: '#fff', borderRadius: 8, height: 8, width: 140, margin: '8px 0 4px 0', overflow: 'hidden'
							}}>
								<div style={{
									background: '#a259ff',
									width: `${Math.min(points / nextLevel * 100, 100)}%`,
									height: '100%'
								}} />
							</div>
							<span style={{ color: '#e0d7fa', fontSize: 13 }}>{points} / {nextLevel} to Level {level + 1}</span>
						</div>
					</div>
				</div>
			</div>
			<div className="main-content" style={{ padding: 32 }}>
				<h2 style={{ marginBottom: 18 }}>Rewards Catalog</h2>
				<div style={{ display: 'flex', gap: 16, marginBottom: 18 }}>
					{categories.map(cat => (
						<button
							key={cat}
							onClick={() => setCategory(cat)}
							style={{
								padding: '8px 18px',
								borderRadius: 16,
								border: 'none',
								background: category === cat ? '#a259ff' : '#eee',
								color: category === cat ? '#fff' : '#333',
								fontWeight: 600,
								cursor: 'pointer'
							}}
						>
							{cat}
						</button>
					))}
					<input
						type="text"
						placeholder="Search rewards..."
						value={search}
						onChange={e => setSearch(e.target.value)}
						style={{
							marginLeft: 'auto',
							padding: 8,
							borderRadius: 8,
							border: '1px solid #ccc',
							minWidth: 180
						}}
					/>
				</div>
				<div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
					{filtered.map(reward => (
						<div key={reward.id} style={{
							background: '#fff',
							borderRadius: 14,
							boxShadow: '0 2px 8px #0001',
							padding: 20,
							width: 260,
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center'
						}}>
							<img src={reward.image} alt={reward.name} style={{ width: 64, height: 64, marginBottom: 12 }} />
							<div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>{reward.name}</div>
							<div style={{ color: '#666', fontSize: 14, marginBottom: 10, textAlign: 'center' }}>{reward.description}</div>
							<div style={{ fontWeight: 600, color: '#a259ff', marginBottom: 10 }}>{reward.points} Points</div>
							{/* Add Donate button for redirect */}
							<button
								style={{
									background: '#a259ff',
									color: '#fff',
									padding: '8px 22px',
									borderRadius: 18,
									fontWeight: 600,
									marginTop: 8,
									border: 'none',
									cursor: 'pointer'
								}}
								onClick={() => navigate('/donate')}
							>
								Donate
							</button>
							{/* ...existing code for Redeem link if needed... */}
						</div>
					))}
					{filtered.length === 0 && (
						<div style={{ color: '#888', fontSize: 16, marginTop: 32 }}>No rewards found.</div>
					)}
				</div>
			</div>
		</div>
	);
}

function AdminPanel() {
	// Example admin state (replace with backend data and real auth)
	const [tab, setTab] = useState('overview');
	const [users, setUsers] = useState([
		{ id: 1, name: 'Alice', email: 'alice@email.com', points: 1200, status: 'active', role: 'member' },
		{ id: 2, name: 'Bob', email: 'bob@email.com', points: 800, status: 'inactive', role: 'member' },
		{ id: 3, name: 'Admin', email: 'admin@email.com', points: 0, status: 'active', role: 'admin' }
	]);
	const [rewards, setRewards] = useState([
		{ id: 1, name: 'Amazon E-Gift Card', points: 500, category: 'Vouchers', active: true },
		{ id: 2, name: 'Eco Donation', points: 300, category: 'Eco', active: true }
	]);
	const [charities, setCharities] = useState([
		{ id: 1, name: 'Red Cross', description: 'Global charity', image: '', address: 'redcross.org', rate: 100 }
	]);
	const [searchUser, setSearchUser] = useState('');
	const [searchReward, setSearchReward] = useState('');
	const [searchCharity, setSearchCharity] = useState('');

	// Simulate real-time updates with polling (replace with WebSocket for production)
	useEffect(() => {
		const interval = setInterval(() => {
			// fetch and update users, rewards, charities here
		}, 5000);
		return () => clearInterval(interval);
	}, []);

	// Only allow admin access (replace with real role check)
	const isAdmin = true; // Replace with real auth/role check

	if (!isAdmin) {
		return (
			<DashboardLayout>
				<div style={{ padding: 32, color: 'red', fontWeight: 600 }}>Access Denied: Admins only.</div>
			</DashboardLayout>
		);
	}

	return (
		<DashboardLayout>
			<div style={{ padding: 32 }}>
				<h2>Admin Panel</h2>
				<div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
					{['overview', 'users', 'rewards', 'charities'].map(t => (
						<button
							key={t}
							onClick={() => setTab(t)}
							style={{
								padding: '8px 18px',
								borderRadius: 16,
								border: 'none',
								background: tab === t ? '#a259ff' : '#eee',
								color: tab === t ? '#fff' : '#333',
								fontWeight: 600,
								cursor: 'pointer'
							}}
						>
							{t.charAt(0).toUpperCase() + t.slice(1)}
						</button>
					))}
				</div>
				{tab === 'overview' && (
					<div>
						<h3>Summary Stats</h3>
						<div>Total Users: {users.length}</div>
						<div>Total Points Redeemed: {users.reduce((a, u) => a + u.points, 0)}</div>
						<div>Active Rewards: {rewards.filter(r => r.active).length}</div>
						<div>Charities: {charities.length}</div>
					</div>
				)}
				{tab === 'users' && (
					<div>
						<h3>User Management</h3>
						<input
							type="text"
							placeholder="Search users..."
							value={searchUser}
							onChange={e => setSearchUser(e.target.value)}
							style={{ marginBottom: 12, padding: 6, borderRadius: 6, border: '1px solid #ccc' }}
						/>
						<table style={{ width: '100%', background: '#fff', borderRadius: 8, marginTop: 8 }}>
							<thead>
								<tr>
									<th>Name</th><th>Email</th><th>Points</th><th>Status</th><th>Role</th><th>Actions</th>
								</tr>
							</thead>
							<tbody>
								{users.filter(u =>
									u.name.toLowerCase().includes(searchUser.toLowerCase()) ||
									u.email.toLowerCase().includes(searchUser.toLowerCase())
								).map(u => (
									<tr key={u.id}>
										<td>{u.name}</td>
										<td>{u.email}</td>
										<td>
											<input
												type="number"
												value={u.points}
												min={0}
												onChange={e => setUsers(users.map(user => user.id === u.id ? { ...user, points: Number(e.target.value) } : user))}
												style={{ width: 70 }}
											/>
										</td>
										<td>
											<select
												value={u.status}
												onChange={e => setUsers(users.map(user => user.id === u.id ? { ...user, status: e.target.value } : user))}
											>
												<option value="active">Active</option>
												<option value="inactive">Inactive</option>
											</select>
										</td>
										<td>{u.role}</td>
										<td>
											<button style={{ color: '#a259ff', border: 'none', background: 'none', cursor: 'pointer' }}>View</button>
											{/* Add 2FA, edit, delete as needed */}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
				{tab === 'rewards' && (
					<div>
						<h3>Rewards Management</h3>
						<input
							type="text"
							placeholder="Search rewards..."
							value={searchReward}
							onChange={e => setSearchReward(e.target.value)}
							style={{ marginBottom: 12, padding: 6, borderRadius: 6, border: '1px solid #ccc' }}
						/>
						<table style={{ width: '100%', background: '#fff', borderRadius: 8, marginTop: 8 }}>
							<thead>
								<tr>
									<th>Name</th><th>Points</th><th>Category</th><th>Status</th><th>Actions</th>
								</tr>
							</thead>
							<tbody>
								{rewards.filter(r =>
									r.name.toLowerCase().includes(searchReward.toLowerCase())
								).map(r => (
									<tr key={r.id}>
										<td>{r.name}</td>
										<td>
											<input
												type="number"
												value={r.points}
												min={0}
												onChange={e => setRewards(rewards.map(reward => reward.id === r.id ? { ...reward, points: Number(e.target.value) } : reward))}
												style={{ width: 70 }}
											/>
										</td>
										<td>{r.category}</td>
										<td>
											<select
												value={r.active ? 'active' : 'inactive'}
												onChange={e => setRewards(rewards.map(reward => reward.id === r.id ? { ...reward, active: e.target.value === 'active' } : reward))}
											>
												<option value="active">Active</option>
												<option value="inactive">Inactive</option>
											</select>
										</td>
										<td>
											<button style={{ color: '#a259ff', border: 'none', background: 'none', cursor: 'pointer' }}>Edit</button>
											<button style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Delete</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
						{/* Add Reward Form (simplified) */}
						<div style={{ marginTop: 24 }}>
							<h4>Add Reward</h4>
							{/* Implement full form as needed */}
							<button style={{ background: '#a259ff', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 600 }}>Add New Reward</button>
						</div>
					</div>
				)}
				{tab === 'charities' && (
					<div>
						<h3>Charity/Donation Management</h3>
						<input
							type="text"
							placeholder="Search charities..."
							value={searchCharity}
							onChange={e => setSearchCharity(e.target.value)}
							style={{ marginBottom: 12, padding: 6, borderRadius: 6, border: '1px solid #ccc' }}
						/>
						<table style={{ width: '100%', background: '#fff', borderRadius: 8, marginTop: 8 }}>
							<thead>
								<tr>
									<th>Name</th><th>Description</th><th>Address</th><th>Rate</th><th>Actions</th>
								</tr>
							</thead>
							<tbody>
								{charities.filter(c =>
									c.name.toLowerCase().includes(searchCharity.toLowerCase())
								).map(c => (
									<tr key={c.id}>
										<td>{c.name}</td>
										<td>{c.description}</td>
										<td>{c.address}</td>
										<td>
											<input
												type="number"
												value={c.rate}
												min={1}
												onChange={e => setCharities(charities.map(charity => charity.id === c.id ? { ...charity, rate: Number(e.target.value) } : charity))}
												style={{ width: 70 }}
											/>
										</td>
										<td>
											<button style={{ color: '#a259ff', border: 'none', background: 'none', cursor: 'pointer' }}>Edit</button>
											<button style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Delete</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
						{/* Add Charity Form (simplified) */}
						<div style={{ marginTop: 24 }}>
							<h4>Add Charity</h4>
							{/* Implement full form as needed */}
							<button style={{ background: '#a259ff', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 600 }}>Add New Charity</button>
						</div>
					</div>
				)}
			</div>
		</DashboardLayout>
	);
}

function DashboardPointsPage({ points, co2Saved, history }) {
	const navigate = useNavigate();

	// EPA: 1 recycled plastic bottle ≈ 0.1 kg CO₂ saved (example, adjust as needed)
	// We'll use the co2Saved prop directly, but you can compute from points if needed.

	return (
		<div className="dashboard">
			<DashboardSidebar navigate={navigate} />
			<div className="main-content" style={{ padding: 32 }}>
				<h2 style={{ marginBottom: 18 }}>Your Impact Dashboard</h2>
				<div style={{
					display: 'flex',
					gap: 32,
					marginBottom: 32,
					flexWrap: 'wrap'
				}}>
					{/* Points Balance Card */}
					<div style={{
						background: '#fff',
						borderRadius: 16,
						padding: 24,
						minWidth: 260,
						boxShadow: '0 2px 8px #0001',
						flex: 1,
						display: 'flex',
						alignItems: 'center'
					}}>
						<img src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png" alt="Points" style={{ width: 56, height: 56, marginRight: 18 }} />
						<div>
							<div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8 }}>Points Balance</div>
							<div>Current: <b style={{ color: "#a259ff" }}>{points.current}</b></div>
							<div>Total Earned: <b>{points.total}</b></div>
							<div>Redeemed: <b>{points.redeemed}</b></div>
						</div>
					</div>
					{/* CO2 Saved Card */}
					<div style={{
						background: '#fff',
						borderRadius: 16,
						padding: 24,
						minWidth: 260,
						boxShadow: '0 2px 8px #0001',
						flex: 1,
						display: 'flex',
						alignItems: 'center'
					}}>
						<img src="https://cdn-icons-png.flaticon.com/512/2909/2909765.png" alt="CO2" style={{ width: 56, height: 56, marginRight: 18 }} />
						<div>
							<div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8 }}>CO₂ Saved</div>
							<div style={{ fontSize: 18, color: "#27ae60" }}>≈ {co2Saved} kg CO₂</div>
							<div style={{ fontSize: 13, color: "#888" }}>Based on your recycling actions</div>
						</div>
					</div>
				</div>
				{/* Transaction History */}
				<div style={{
					background: '#fff',
					borderRadius: 16,
					padding: 24,
					boxShadow: '0 2px 8px #0001',
					marginBottom: 32
				}}>
					<div style={{ fontWeight: 700, fontSize: 18, marginBottom: 12 }}>Transaction History</div>
					{history && history.length > 0 ? (
						<table style={{ width: '100%', fontSize: 15 }}>
							<thead>
								<tr>
									<th style={{ textAlign: 'left', paddingBottom: 6 }}>Type</th>
									<th style={{ textAlign: 'left', paddingBottom: 6 }}>Points</th>
									<th style={{ textAlign: 'left', paddingBottom: 6 }}>Date</th>
									<th style={{ textAlign: 'left', paddingBottom: 6 }}>Details</th>
								</tr>
							</thead>
							<tbody>
								{history.map((item, idx) => (
									<tr key={idx}>
										<td>{item.type}</td>
										<td>{item.points}</td>
										<td>{new Date(item.timestamp).toLocaleString()}</td>
										<td>{item.details || '-'}</td>
									</tr>
								))}
							</tbody>
						</table>
					) : (
						<div style={{ color: '#888' }}>No transactions yet.</div>
					)}
				</div>
				{/* Motivational Image */}
				<div style={{ textAlign: 'center', marginTop: 24 }}>
					<img
						src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
						alt="Eco Motivation"
						style={{ width: 320, borderRadius: 18, boxShadow: '0 2px 12px #0002' }}
					/>
					<div style={{ color: '#27ae60', fontWeight: 600, marginTop: 10 }}>
						Every action counts for a greener planet!
					</div>
				</div>
			</div>
		</div>
	);
}

export default App;
