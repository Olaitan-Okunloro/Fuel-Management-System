const bcrypt = require('bcryptjs');
const { Organization, User, Department } = require('../models');

exports.registerOrganization = async (req, res) => {
  try {
    const {
      organization_name,
      email,
      admin_name,
      admin_email,
      password,
      departments = [],
    } = req.body;

    if (!organization_name || !email || !admin_email || !password) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // 1️⃣ Create organization
    const org = await Organization.create({
      name: organization_name,
      email,
    });

    // 2️⃣ Create departments (if provided)
    let createdDepartments = [];

    if (Array.isArray(departments) && departments.length > 0) {
      const deptPayload = departments.map(name => ({
        name,
        organization_id: org.id,
      }));

      createdDepartments = await Department.bulkCreate(deptPayload);
    }

    // 3️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4️⃣ Create super admin user
    const admin = await User.create({
      organization_id: org.id,
      full_name: admin_name,
      email: admin_email,
      password: hashedPassword,
      role: 'SUPER_ADMIN',
      department_id: createdDepartments[0]?.id || null,
    });

    return res.status(201).json({
      message: 'Organization registered successfully',
      organization: org,
      departments: createdDepartments,
      admin,
    });

  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};
