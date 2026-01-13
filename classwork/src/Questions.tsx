import React from "react";

// Defining an interface ensures type safety for our data
interface User {
	name: string;
	age: number;
}

const Questions: React.FC = () => {
	// 1. Data Source
	const rawNames: string[] = ["alice", "bob", "charlie"];
	const upperNames = rawNames.map((name) => name.toUpperCase());

	const users: User[] = [
		{ name: "John", age: 25 },
		{ name: "Jane", age: 17 },
		{ name: "Alex", age: 32 },
		{ name: "Mia", age: 15 },
	];
	const adults = users
		.filter((user) => user.age > 18)
		.map((user) => user.name);

	const cart = [
		{ name: "Laptop", price: 1200 },
		{ name: "Mouse", price: 25 },
		{ name: "Keyboard", price: 80 },
	];
	const sum = cart
		.map((item) => item.price)
		.reduce((acc, curr) => acc + curr, 0);

	const people = [
		{ first: "John", last: "Doe" },
		{ first: "Anna", last: "Smith" },
	];

	const products = [
		{ name: "iPhone 14", price: 1200, inStock: true },
		{ name: "MacBook", price: 1800, inStock: false },
		{ name: "AirPods", price: 250, inStock: true },
		{ name: "iPad Pro", price: 1100, inStock: true },
	];
	const inStockProducts = products
		.filter((product) => product.inStock)
		.filter((product) => product.price > 1000)
		.map((product) => ({ name: product.name }));

	const students = [
		{ name: "Riya", score: 92 },
		{ name: "Aman", score: 78 },
		{ name: "Sneha", score: 88 },
		{ name: "Karan", score: 65 },
		{ name: "Priya", score: 95 },
	];
	const studentsAbove80 = students.filter((student) => student.score > 80);
	const averageScore =
		studentsAbove80.reduce((acc, curr) => acc + curr.score, 0) /
		studentsAbove80.length;

	const items = [
		{ name: "Smartphone", price: 32000 },
		{ name: "Charger", price: 1200 },
		{ name: "Headphones", price: 4500 },
		{ name: "Power Bank", price: 1800 },
	];
	const newItemsList = items
		.map((item) => {
			if (item.price > 1500) {
				return { ...item, price: item.price * 0.8 };
			}
			return item;
		})
		.reduce((acc, curr) => acc + curr.price, 0);

	const tasks = [
		{ title: "Database Migration", priority: "high", completed: true },
		{ title: "UI Redesign", priority: "medium", completed: true },
		{ title: "API Testing", priority: "high", completed: false },
		{ title: "Security Audit", priority: "high", completed: true },
	];
	const highPriorityCompletedTasks = tasks
		.filter((task) => task.priority === "high")
		.filter((task) => task.completed)
		.map((task) => task.title);
	const allHighPriorityCompleted = highPriorityCompletedTasks.join(", ");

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

			<hr />

			<h2>Total Cart Price</h2>
			<p>${sum}</p>

			<hr />

			<h2>Full Names</h2>
			<ul>
				{people.map((person) => (
					<li>
						{person.first} the ducking {person.last}
					</li>
				))}
			</ul>

			<hr />

			<h2>In-Stock Products Over $1000</h2>
			<ul>
				{inStockProducts.map((temp) => (
					<li>{temp.name}</li>
				))}
			</ul>

			<hr />
			<h2>Students with Scores Above 80</h2>
			<ul>
				{studentsAbove80.map((student) => (
					<li>
						{student.name} - {student.score}
					</li>
				))}
			</ul>
			<p>Average Score: {averageScore.toFixed(2)}</p>

			<hr />
			<h2>New Total Price after Discounts</h2>
			<p>${newItemsList.toFixed(2)}</p>

			<hr />
			<p>{allHighPriorityCompleted}</p>
		</div>
	);
};

export default Questions;
