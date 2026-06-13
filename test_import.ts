import axios from 'axios';
async function test() {
  try {
    const res = await axios.post('http://localhost:3000/api/admin/import-problems', [{
      title: "Test Problem",
      description: "Test",
      topic: "Test",
      difficulty: "Easy",
      time_limit: 1.0,
      memory_limit: 256,
      input_format: "Test",
      output_format: "Test",
      sample_input: "1 2",
      sample_output: "3",
      test_cases: [
        { input: "1 2", expected_output: "3", is_sample: true }
      ]
    }], {
      headers: {
        Cookie: "userId=1"
      }
    });
    console.log(res.data);
  } catch (e: any) {
    console.error(e.response?.data || e.message);
  }
}
test();
