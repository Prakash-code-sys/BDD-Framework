export default {
  default: {
    paths: ['Feature/*.feature'],
    require: ['support/*.js', 'stepDefinition/*.js'],
    format: ['progress', 'json:reports/cucumber-report.json'],
    publishQuiet: true
  }
};

