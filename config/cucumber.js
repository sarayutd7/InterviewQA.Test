const common = {
  require: ['src/support/**/*.js', 'src/step_definitions/**/*.js'],
  format: ['progress-bar'],
  publishQuiet: true,
};

module.exports = {
  default: common,
  ui: {
    ...common,
    paths: ['src/features/ui/**/*.feature'],
    format: [...common.format, 'json:reports/json/ui_report.json'],
  },
  api: {
    ...common,
    paths: ['src/features/api/**/*.feature'],
    format: [...common.format, 'json:reports/json/api_report.json'],
  },
};
