const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('../models/User');

const VALID_BUSINESS_YEARS = ['new', '1-3', '3-5', '5+'];

function normalizeString(value) {
    return String(value || '').trim();
}

function normalizePhone(phone) {
    return String(phone || '').replace(/\s+/g, '');
}

function normalizeEmail(email) {
    return normalizeString(email).toLowerCase();
}

function pickFirstValue(...values) {
    return values.find((value) => normalizeString(value));
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^\+?[0-9]{10,15}$/.test(phone);
}

function isValidPincode(pincode) {
    return !pincode || /^[0-9]{6}$/.test(normalizeString(pincode));
}

function isValidGstNumber(gstNumber) {
    return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gstNumber);
}

function isValidPanNumber(panNumber) {
    return /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panNumber);
}

function isStrongPassword(password) {
    return (
        password.length >= 8 &&
        /[a-z]/.test(password) &&
        /[A-Z]/.test(password) &&
        /[0-9]/.test(password)
    );
}

function buildToken(user) {
    return jwt.sign(
        {
            id: user._id.toString(),
            email: user.email,
            role: user.role,
            businessName: user.businessName,
            fullName: user.fullName,
            sessionVersion: Number(user.sessionVersion || 0)
        },
        process.env.JWT_SECRET || 'earlybird_secret_key',
        { expiresIn: '7d' }
    );
}

function formatUser(user) {
    const createdAt = user.createdAt ? new Date(user.createdAt) : null;

    return {
        id: user._id ? user._id.toString() : String(user.id || ''),
        full_name: user.fullName,
        fullName: user.fullName,
        business_name: user.businessName,
        businessName: user.businessName,
        organization_name: user.businessName,
        email: user.email,
        phone: user.phone,
        business_type: user.businessType,
        businessType: user.businessType,
        address: user.businessAddress,
        city: user.city,
        state: user.state,
        pincode: user.pincode,
        gst: user.gstNumber || '',
        pan: user.panNumber || '',
        role: user.role,
        memberSince: createdAt
            ? new Intl.DateTimeFormat('en-US', {
                  month: 'long',
                  year: 'numeric'
              }).format(createdAt)
            : ''
    };
}

function buildRegistrationPayload(body) {
    return {
        fullName: normalizeString(pickFirstValue(body.fullName, body.full_name, body.name)),
        businessName: normalizeString(
            pickFirstValue(
                body.businessName,
                body.business_name,
                body.organizationName,
                body.organization_name,
                body.companyName,
                body.company_name
            )
        ),
        email: normalizeEmail(body.email),
        phone: normalizePhone(body.phone),
        password: String(body.password || ''),
        businessType: normalizeString(
            pickFirstValue(
                body.businessType,
                body.business_type,
                body.organizationType,
                body.organization_type
            ) || 'other'
        ),
        yearsInBusiness: normalizeString(
            pickFirstValue(body.yearsInBusiness, body.years_in_business, body.yearsInOperation) ||
                'new'
        ),
        udyamRegistration: normalizeString(
            pickFirstValue(body.udyamNumber, body.udyam_number, body.registrationNumber)
        ),
        gstNumber: normalizeString(
            pickFirstValue(body.gstNumber, body.gst_number, body.gst)
        ).toUpperCase(),
        panNumber: normalizeString(
            pickFirstValue(body.panNumber, body.pan_number, body.pan)
        ).toUpperCase(),
        businessAddress: normalizeString(
            pickFirstValue(body.address, body.business_address, body.organization_address)
        ),
        city: normalizeString(body.city),
        state: normalizeString(body.state),
        pincode: normalizeString(body.pincode)
    };
}

function validateRegistrationPayload(payload) {
    const errors = [];

    if (!payload.fullName) {
        errors.push({ field: 'fullName', message: 'Full name is required' });
    }

    if (!payload.businessName) {
        errors.push({ field: 'businessName', message: 'Business name is required' });
    }

    if (!isValidEmail(payload.email)) {
        errors.push({ field: 'email', message: 'Please provide a valid email address' });
    }

    if (!isValidPhone(payload.phone)) {
        errors.push({ field: 'phone', message: 'Please provide a valid phone number' });
    }

    if (!isStrongPassword(payload.password)) {
        errors.push({
            field: 'password',
            message: 'Password must be at least 8 characters and include upper, lower, and numeric characters'
        });
    }

    if (!VALID_BUSINESS_YEARS.includes(payload.yearsInBusiness)) {
        errors.push({
            field: 'yearsInBusiness',
            message: 'Please select a valid business tenure'
        });
    }

    if (payload.pincode && !isValidPincode(payload.pincode)) {
        errors.push({ field: 'pincode', message: 'Pincode must be exactly 6 digits' });
    }

    if (payload.gstNumber && !isValidGstNumber(payload.gstNumber)) {
        errors.push({
            field: 'gstNumber',
            message: 'Invalid GSTIN format (e.g. 22AAAAA0000A1Z5)'
        });
    }

    if (payload.panNumber && !isValidPanNumber(payload.panNumber)) {
        errors.push({
            field: 'panNumber',
            message: 'Invalid PAN format (e.g. ABCDE1234F)'
        });
    }

    return errors;
}

function validateLoginPayload(body) {
    const email = normalizeEmail(body.email);
    const password = String(body.password || '');
    const errors = [];

    if (!isValidEmail(email)) {
        errors.push({ field: 'email', message: 'Please provide a valid email address' });
    }

    if (!password.trim()) {
        errors.push({ field: 'password', message: 'Password is required' });
    }

    return { email, password, errors };
}

async function registerUser(body) {
    const payload = buildRegistrationPayload(body);
    const errors = validateRegistrationPayload(payload);

    if (errors.length > 0) {
        return { status: 400, body: { errors } };
    }

    const existingUser = await User.findOne({
        $or: [{ email: payload.email }, { phone: payload.phone }]
    }).lean();

    if (existingUser) {
        const duplicateField = existingUser.email === payload.email ? 'email' : 'phone';

        return {
            status: 409,
            body: {
                error: `${duplicateField === 'email' ? 'Email' : 'Phone number'} already registered`,
                code: 'USER_EXISTS',
                field: duplicateField
            }
        };
    }

    const passwordHash = await bcrypt.hash(payload.password, 10);

    const user = await User.create({
        fullName: payload.fullName,
        businessName: payload.businessName,
        email: payload.email,
        phone: payload.phone,
        passwordHash,
        businessType: payload.businessType || 'other',
        yearsInBusiness: payload.yearsInBusiness,
        udyamRegistration: payload.udyamRegistration,
        gstNumber: payload.gstNumber,
        panNumber: payload.panNumber,
        businessAddress: payload.businessAddress,
        city: payload.city,
        state: payload.state,
        pincode: payload.pincode
    });

    return {
        status: 201,
        body: {
            message: 'Registration successful',
            token: buildToken(user),
            user: formatUser(user)
        }
    };
}

async function loginUser(body) {
    const { email, password, errors } = validateLoginPayload(body);

    if (errors.length > 0) {
        return { status: 400, body: { errors } };
    }

    const user = await User.findOne({ email });

    if (!user) {
        return { status: 401, body: { error: 'Invalid credentials', code: 'INVALID_CREDENTIALS' } };
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);

    if (!passwordMatches) {
        return { status: 401, body: { error: 'Invalid credentials', code: 'INVALID_CREDENTIALS' } };
    }

    return {
        status: 200,
        body: {
            message: 'Login successful',
            token: buildToken(user),
            user: formatUser(user)
        }
    };
}

module.exports = {
    buildRegistrationPayload,
    validateRegistrationPayload,
    validateLoginPayload,
    registerUser,
    loginUser,
    formatUser
};
