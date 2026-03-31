import axios from "axios";
async function check() {
  try {
    const res = await axios.get("http://localhost:3000/api/problems");
    const problems = res.data;
    const difficulties = new Set(problems.map((p: any) => p.difficulty));
    console.log("Difficulties:", Array.from(difficulties));
  } catch (err: any) {
    console.error("Problems Error:", err.response?.status, err.response?.data);
  }
}
check();
