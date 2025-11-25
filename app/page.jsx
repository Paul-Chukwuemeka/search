"use client";
import { useState, useEffect, use } from "react";

export default function Home() {
  const [data, setData] = useState(null);
  const [input, setInput] = useState(null);
  const [countries, setCountries] = useState(null);
  const [option,setOption] = useState(null)
  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/data.json");
      const vals = await res.json();
      const options = Array.from(new Set(vals.map((val) => val.country)));
      setCountries(options);
      setData(vals);
    }
    fetchData();
  }, []);

  console.log("test");

  const filtered = input || option
    ? data.filter(
        (item) => item.name.includes(input) || item.email.includes(input) || item.country == option
      )
    : data;


  return (
    <div className="p-4 flex flex-col items-center gap-4 ">
      <input
        type="text"
        className="w-full max-w-lg outline-none p-2 rounded-lg bg-gray-100 border-2 border-gray-400"
        placeholder="search users"
        onChange={(e) => {
          setInput(e.target.value);
        }}
      />
      <select onChange={(e)=>{
        setOption(e.target.value)
      }}>
        <option value="null">Select your Country</option>
        {countries && countries.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
      <div className="flex flex-col w-full max-w-4xl gap-4 p-6">
        {filtered ? (
          filtered.map((item, i) => {
            return (
              <div
                key={i}
                className="bg-gray-200 font-semibold text-lg grid grid-cols-2 gap-2  p-4"
              >
                <p>Name: {item.name} </p>
                <p>Email: {item.email} </p>
                <p>Country: {item.country} </p>
                <p>Age: {item.age} </p>
                <p>Active: {item.isActive ? "true" : "false"} </p>
              </div>
            );
          })
        ) : (
          <h1 className="text-xl font-semibold">No User </h1>
        )}
      </div>
    </div>
  );
}
