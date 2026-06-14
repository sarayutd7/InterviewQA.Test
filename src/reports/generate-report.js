const fs = require('fs');
const path = require('path');
const reporter = require('cucumber-html-reporter');

const jsonDir = path.join(__dirname, '../../reports/json');
const output = path.join(__dirname, '../../reports/cucumber_report.html');

if (!fs.existsSync(jsonDir) || fs.readdirSync(jsonDir).length === 0) {
  console.warn(`No cucumber json reports found in ${jsonDir}. Skipping HTML report generation.`);
  process.exit(0);
}

reporter.generate({
  theme: 'bootstrap',
  jsonDir,
  output,
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: false,
  metadata: {
    'Test Environment': process.env.TEST_ENV || 'QA',
    Platform: process.platform,
  },
});
