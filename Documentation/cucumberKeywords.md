| Keyword              | Purpose                                               |
| -------------------- | ----------------------------------------------------- |
| **Feature**          | Describes the functionality being tested              |
| **Background**       | Common steps executed before each scenario            |
| **Scenario**         | Represents a test case                                |
| **Scenario Outline** | Data-driven scenario using multiple sets of test data |
| **Examples**         | Provides test data for Scenario Outline               |
| **Given**            | Defines the precondition/setup                        |
| **When**             | Defines the action performed                          |
| **Then**             | Defines the expected result                           |
| **And**              | Adds additional Given/When/Then steps                 |
| **But**              | Defines a negative condition or exception             |
| **Rule**             | Groups scenarios under a business rule                |
| **Tags (@)**         | Used for grouping and filtering scenarios             |

--------------------------------------------------------------------------------

```Scenario Outline```
Feature: Login
  Background:
    Given the user launches the application

  Scenario Outline: Login with multiple users
    Given the user is on the login page
    When the user enters "<username>" and "<password>"
    Then the login result should be "<result>"

    Examples:
      | username | password | result  |
      | admin    | admin123 | Success |
      | user1    | wrong123 | Failed  |

```Tags Example```
@smoke
Scenario: Verify Login

@regression
Scenario: Verify Logout

@smoke @regression
Scenario: Verify Profile Updates


```To run test```
npx cucumber-js --tags "@smoke"