import Company from './models/company';
import User from './models/user';
import bcrypt from 'bcrypt';
import database from './config/database';

export async function setupCompanyAndAdmin(data: {
  name: string;
  gst_no?: string;
  phone: string;
  website?: string;
  groups?: string;
  currency: string;
  is_admin_company: boolean;
  address: string;
  city: string;
  state: string;
  zipcode?: string;
  country?: string;
  source?: string;
  username: string;
  useremail: string;
  userphone: string;
  password: string;
}): Promise<void> {
  const {
    name,
    gst_no,
    phone,
    website,
    groups,
    currency,
    is_admin_company,
    address,
    city,
    state,
    zipcode,
    country,
    source,
    username,
    useremail,
    userphone,
    password,
  } = data;

  try {
    await database.authenticate(); // ✅ Ensure the database connection works

    await database.transaction(async (transaction) => {
      // ✅ Check if the company already exists
      let company = await Company.findOne({ where: { name }, transaction });
      if (company) {
        throw new Error(`Company "${name}" already exists.`);
      }

      // ✅ Create the company
      company = await Company.create(
        {
          name,
          gst_no,
          phone,
          website,
          groups,
          currency,
          is_admin_company,
          address,
          city,
          state,
          zipcode,
          country,
          source,
        },
        { transaction }
      );

      console.log(`✅ Company created: ${company.name}`);

      // ✅ Check if the user already exists
      let user = await User.findOne({ where: { email: useremail }, transaction });
      if (user) {
        throw new Error(`User with email "${useremail}" already exists.`);
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      // ✅ Create the admin user
      user = await User.create(
        {
          name: username,
          email: useremail,
          phone: userphone,
          password: hashedPassword,
          is_super_admin: is_admin_company,
          company_id: company.id,
        },
        { transaction }
      );

      console.log(`✅ Admin User created: ${useremail}`);
    });

    console.log('✅ Setup completed successfully.');
  } catch (error: any) {
    if (error.name === 'SequelizeValidationError') {
      console.error(`❌ Validation Error: ${error.errors.map((e: any) => e.message).join(', ')}`);
    } else {
      console.error(`❌ Setup failed: ${error.message}`);
    }
    throw error;
  }
}
