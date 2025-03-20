#!/usr/bin/env ts-node

import inquirer from 'inquirer';
import { setupCompanyAndAdmin } from '../src/setup';
import User from '../src/models/user';
import Company from '../src/models/company';

// 👉 Constants
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CURRENCY_OPTIONS = ['INR', 'USD', 'EUR', 'GBP', 'JPY'];

// 👉 Types
type ValidationResult = boolean | string;

// 👉 Validation Helpers
async function validateUniqueEmail(email: string): Promise<ValidationResult> {
  if (!EMAIL_REGEX.test(email)) return 'Please enter a valid email address!';
  const existingUser = await User.findOne({ where: { email } });
  return existingUser ? `User with email "${email}" already exists!` : true;
}

async function validateUniquePhone(phone: string): Promise<ValidationResult> {
  if (phone.length < 10) return 'Phone number must be at least 10 digits!';
  const existingUser = await User.findOne({ where: { phone } });
  return existingUser ? 'Phone number is already in use!' : true;
}

async function validateUniqueCompanyName(name: string): Promise<ValidationResult> {
  if (!name) return 'Company name is required!';
  const existingCompany = await Company.findOne({ where: { name } });
  return existingCompany ? `Company "${name}" already exists!` : true;
}

function validateRequired(input: string, fieldName: string): ValidationResult {
  return input ? true : `${fieldName} is required!`;
}

// 👉 Main Setup Function
async function runSetup(): Promise<void> {
  try {
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'name',
        message: 'Enter the company name:',
        validate: (input) => validateUniqueCompanyName(input),
      },
      {
        type: 'input',
        name: 'gst_no',
        message: 'Enter GST number (Optional):',
      },
      {
        type: 'input',
        name: 'phone',
        message: 'Enter company phone number:',
        validate: (input) => validateRequired(input, 'Phone number'),
      },
      {
        type: 'input',
        name: 'email',
        message: 'Enter company email:',
        validate: (input) => {
          if (!EMAIL_REGEX.test(input)) return 'Please enter a valid email address!';
          return validateRequired(input, 'Email');
        },
      },
      {
        type: 'input',
        name: 'website',
        message: 'Enter website URL (Optional):',
      },
      {
        type: 'input',
        name: 'groups',
        message: 'Enter company groups (Optional):',
      },
      {
        type: 'list',
        name: 'currency',
        message: 'Select currency:',
        choices: CURRENCY_OPTIONS,
        default: 'INR',
      },
      {
        type: 'confirm',
        name: 'is_admin_company',
        message: 'Is this an Admin Company?',
        default: false,
      },
      {
        type: 'input',
        name: 'address',
        message: 'Enter company address:',
        validate: (input) => validateRequired(input, 'Address'),
      },
      {
        type: 'input',
        name: 'city',
        message: 'Enter city:',
        validate: (input) => validateRequired(input, 'City'),
      },
      {
        type: 'input',
        name: 'state',
        message: 'Enter state:',
        validate: (input) => validateRequired(input, 'State'),
      },
      {
        type: 'input',
        name: 'zipcode',
        message: 'Enter zipcode (Optional):',
      },
      {
        type: 'input',
        name: 'country',
        message: 'Enter country (Optional):',
      },
      {
        type: 'input',
        name: 'source',
        message: 'Enter source (Optional):',
      },
      {
        type: 'input',
        name: 'username',
        message: 'Enter user name:',
        validate: (input) => validateRequired(input, 'User name'),
      },
      {
        type: 'input',
        name: 'useremail',
        message: 'Enter the user email:',
        validate: (input) => validateUniqueEmail(input),
      },
      {
        type: 'input',
        name: 'userphone',
        message: 'Enter the user phone:',
        validate: (input) => validateUniquePhone(input),
      },
      {
        type: 'password',
        name: 'password',
        message: 'Enter the admin password:',
        mask: '*',
        validate: (input) => input.length >= 6 ? true : 'Password must be at least 6 characters long!',
      },
    ]);

    // 👉 Create company and admin after all validations pass
    await setupCompanyAndAdmin(answers);

    console.log('✅ Setup completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error(`❌ Error during setup: ${(error as Error).message}`);
    process.exit(1);
  }
}

// 👉 Run the setup
runSetup();
