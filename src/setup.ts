import Company from './models/company';
import User from './models/user';
import bcrypt from 'bcrypt';
import database from './config/database';
import {DECISION} from './utils/enum.data';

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
  is_admin_user: boolean;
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
    is_admin_user,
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
      if (is_admin_company) {
        const comapnies = await Company.findAll({ where: { is_admin_company: 'yes' }, transaction });
        if (comapnies.length > 0) {
          for (const comp of comapnies) {
            comp.is_admin_company = DECISION.NO;
            await comp.update({ is_admin_company: false }, { transaction });          }
        }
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

      let users = await User.findAll({ where: { company_id: company.id, is_super_admin:1 }, transaction });
      if (users.length > 0) {
       for (const user of users) {
         await user.update({ is_super_admin: 0 }, { transaction });
       }
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      // ✅ Create the admin user
      let user = await User.create(
        {
          name: username,
          email: useremail,
          phone: userphone,
          password: hashedPassword,
          is_super_admin: is_admin_user,
          company_id: company.id,
          status: 'active'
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
