
/* cspell: disable */

/*

$ cucumber-js

*/

/*
# features/login.feature
Feature: User login

  Scenario: Successful login
    Given пользователь на странице входа
    When он вводит правильный логин и пароль
    Then он попадает на главную страницу

*/

// stepDefinitions/loginSteps.js
const { Given, When, Then } = require('@cucumber/cucumber');

Given('пользователь на странице входа', function () {
  // Логика, чтобы открыть страницу входа
});

When('он вводит правильный логин и пароль', function () {
  // Логика, чтобы ввести логин и пароль
});

Then('он попадает на главную страницу', function () {
  // Логика проверки, что пользователь на главной странице
});
