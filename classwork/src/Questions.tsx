import React from "react";

// Defining an interface ensures type safety for our data
interface User {
	name: string;
	age: number;
}

const Questions: React.FC = () => {
	// 1. Data Source
	const rawNames: string[] = ["alice", "bob", "charlie"];

	const users: User[] = [
		{ name: "John", age: 25 },
		{ name: "Jane", age: 17 },
		{ name: "Alex", age: 32 },
		{ name: "Mia", age: 15 },
	];

	// 2. Logic: Uppercase conversion
	const upperNames = rawNames.map((name) => name.toUpperCase());

	// 3. Logic: Filter and extract names
	const adults = users
		.filter((user) => user.age > 18)
		.map((user) => user.name);

	return (
		<div style={{ padding: "20px", fontFamily: "sans-serif" }}>
			<h2>Uppercase Names</h2>
			<ul>
				{upperNames.map((name) => (
					<li key={name}>{name}</li>
				))}
			</ul>

			<hr />

			<h2>Adults (Over 18)</h2>
			<ul>
				{adults.map((name) => (
					<li key={name}>{name}</li>
				))}
			</ul>
		</div>
	);
};

export default Questions;
