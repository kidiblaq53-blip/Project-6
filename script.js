function generateReport() {
  let names = ["John", "Mary", "David", "Grace", "Paul", "Sarah", "James", "Victor"];
  let scores = [76, 45, 90, 61, 33, 82, 54, 98];

  let total = 0;
  let passes = 0;
  let fails = 0;

  let highest = scores[0];
  let lowest = scores[0];
  let highestStudent = names[0];
  let lowestStudent = names[0];

  let aboveAverage = [];
  let belowAverage = [];
  let excellent = [];
  let needsImprovement = [];

  let output = "<h2>Class Report</h2>";

  for (let i = 0; i < names.length; i++) {
      let status = scores[i] >= 50 ? "Pass" : "Fail";

      output += `<p>${names[i]} -> ${scores[i]} -> 
      <span class="${status === "Pass" ? "pass" : "fail"}">${status}</span></p>`;

      total += scores[i];

      if (scores[i] >= 50) passes++;
      else fails++;

      if (scores[i] > highest) {
          highest = scores[i];
          highestStudent = names[i];
      }

      if (scores[i] < lowest) {
          lowest = scores[i];
          lowestStudent = names[i];
      }

      if (scores[i] >= 80) excellent.push(names[i]);
      if (scores[i] < 50) needsImprovement.push(names[i]);
  }

  let average = total / scores.length;

  for (let i = 0; i < scores.length; i++) {
      if (scores[i] >= average) aboveAverage.push(names[i]);
      else belowAverage.push(names[i]);
  }

  output += `<div class="section-title">Summary</div>`;
  output += `<p>Average: ${average.toFixed(1)}</p>`;
  output += `<p>Highest: ${highestStudent} (${highest})</p>`;
  output += `<p>Lowest: ${lowestStudent} (${lowest})</p>`;
  output += `<p>Passes: ${passes}</p>`;
  output += `<p>Fails: ${fails}</p>`;
  output += `<p>Students Above Average: ${aboveAverage.join(", ")}</p>`;
  output += `<p>Students Below Average: ${belowAverage.join(", ")}</p>`;
  output += `<p>Difference: ${highest - lowest}</p>`;

  output += `<div class="section-title">Excellent Students</div>`;
  output += `<p>${excellent.join(", ")}</p>`;

  output += `<div class="section-title">Needs Improvement</div>`;
  output += `<p>${needsImprovement.join(", ")}</p>`;

  document.getElementById("report").innerHTML = output;
}