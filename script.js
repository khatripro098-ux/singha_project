<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Country Form</title>
<style>
  body {
    font-family: Arial, sans-serif;
    padding: 30px;
    background-color: #f2f2f2;
  }
  form {
    background: #fff;
    padding: 20px;
    border-radius: 10px;
    max-width: 400px;
    box-shadow: 0 0 10px rgba(0,0,0,0.1);
  }
  label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
  }
  select, input {
    width: 100%;
    padding: 8px;
    margin-bottom: 15px;
    border-radius: 5px;
    border: 1px solid #ccc;
  }
  button {
    padding: 10px 15px;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
  }
  button:hover {
    background-color: #45a049;
  }
</style>
</head>
<body>

<form>
  <label for="country">Select your country:</label>
  <select id="country">
    <option value="">-- Choose a country --</option>
  </select>

  <label for="phone">Phone Number:</label>
  <input type="tel" id="phone" placeholder="Enter your phone number">

  <button type="submit">Submit</button>
</form>

<script>
  // Your countries array
  const countries = [
    { name: "Afghanistan", code: "AF", phoneCode: "+93", flag: "🇦🇫" },
    { name: "Albania", code: "AL", phoneCode: "+355", flag: "🇦🇱" },
    { name: "Algeria", code: "DZ", phoneCode: "+213", flag: "🇩🇿" },
    { name: "Argentina", code: "AR", phoneCode: "+54", flag: "🇦🇷" },
    { name: "Australia", code: "AU", phoneCode: "+61", flag: "🇦🇺" },
    { name: "Austria", code: "AT", phoneCode: "+43", flag: "🇦🇹" },
    { name: "Bangladesh", code: "BD", phoneCode: "+880", flag: "🇧🇩" },
    { name: "Belgium", code: "BE", phoneCode: "+32", flag: "🇧🇪" },
    { name: "Brazil", code: "BR", phoneCode: "+55", flag: "🇧🇷" },
    { name: "Canada", code: "CA", phoneCode: "+1", flag: "🇨🇦" },
    { name: "China", code: "CN", phoneCode: "+86", flag: "🇨🇳" },
    { name: "Denmark", code: "DK", phoneCode: "+45", flag: "🇩🇰" },
    { name: "Egypt", code: "EG", phoneCode: "+20", flag: "🇪🇬" },
    { name: "Finland", code: "FI", phoneCode: "+358", flag: "🇫🇮" },
    { name: "France", code: "FR", phoneCode: "+33", flag: "🇫🇷" },
    { name: "Germany", code: "DE", phoneCode: "+49", flag: "🇩🇪" },
    { name: "Greece", code: "GR", phoneCode: "+30", flag: "🇬🇷" },
    { name: "India", code: "IN", phoneCode: "+91", flag: "🇮🇳" },
    { name: "Indonesia", code: "ID", phoneCode: "+62", flag: "🇮🇩" },
    { name: "Ireland", code: "IE", phoneCode: "+353", flag: "🇮🇪" },
    { name: "Italy", code: "IT", phoneCode: "+39", flag: "🇮🇹" },
    { name: "Japan", code: "JP", phoneCode: "+81", flag: "🇯🇵" },
    { name: "Malaysia", code: "MY", phoneCode: "+60", flag: "🇲🇾" },
    { name: "Mexico", code: "MX", phoneCode: "+52", flag: "🇲🇽" },
    { name: "Netherlands", code: "NL", phoneCode: "+31", flag: "🇳🇱" },
    { name: "New Zealand", code: "NZ", phoneCode: "+64", flag: "🇳🇿" },
    { name: "Norway", code: "NO", phoneCode: "+47", flag: "🇳🇴" },
    { name: "Pakistan", code: "PK", phoneCode: "+92", flag: "🇵🇰" },
    { name: "Philippines", code: "PH", phoneCode: "+63", flag: "🇵🇭" },
    { name: "Poland", code: "PL", phoneCode: "+48", flag: "🇵🇱" },
    { name: "Portugal", code: "PT", phoneCode: "+351", flag: "🇵🇹" },
    { name: "Russia", code: "RU", phoneCode: "+7", flag: "🇷🇺" },
    { name: "Saudi Arabia", code: "SA", phoneCode: "+966", flag: "🇸🇦" },
    { name: "Singapore", code: "SG", phoneCode: "+65", flag: "🇸🇬" },
    { name: "South Africa", code: "ZA", phoneCode: "+27", flag: "🇿🇦" },
    { name: "South Korea", code: "KR", phoneCode: "+82", flag: "🇰🇷" },
    { name: "Spain", code: "ES", phoneCode: "+34", flag: "🇪🇸" },
    { name: "Sweden", code: "SE", phoneCode: "+46", flag: "🇸🇪" },
    { name: "Switzerland", code: "CH", phoneCode: "+41", flag: "🇨🇭" },
    { name: "Thailand", code: "TH", phoneCode: "+66", flag: "🇹🇭" },
    { name: "Turkey", code: "TR", phoneCode: "+90", flag: "🇹🇷" },
    { name: "Ukraine", code: "UA", phoneCode: "+380", flag: "🇺🇦" },
    { name: "United Arab Emirates", code: "AE", phoneCode: "+971", flag: "🇦🇪" },
    { name: "United Kingdom", code: "GB", phoneCode: "+44", flag: "🇬🇧" },
    { name: "United States", code: "US", phoneCode: "+1", flag: "🇺🇸" },
    { name: "Vietnam", code: "VN", phoneCode: "+84", flag: "🇻🇳" }
  ];

  const countrySelect = document.getElementById("country");

  countries.forEach(country => {
    const option = document.createElement("option");
    option.value = country.phoneCode;
    option.textContent = `${country.flag} ${country.name} (${country.phoneCode})`;
    countrySelect.appendChild(option);
  });
</script>

</body>
</html>
