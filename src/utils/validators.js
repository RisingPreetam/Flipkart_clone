export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return 'Email is required';
  if (!re.test(email)) return 'Please enter a valid email address';
  return '';
};

export const validatePhone = (phone) => {
  const re = /^[6-9]\d{9}$/;
  if (!phone) return 'Phone number is required';
  if (!re.test(phone)) return 'Please enter a valid 10-digit phone number';
  return '';
};

export const validatePassword = (password) => {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  if (password.length > 128) return 'Password is too long';
  return '';
};

export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) return 'Please confirm your password';
  if (password !== confirmPassword) return 'Passwords do not match';
  return '';
};

export const validateName = (name) => {
  if (!name) return 'Name is required';
  if (name.trim().length < 2) return 'Name must be at least 2 characters';
  if (name.trim().length > 100) return 'Name is too long';
  return '';
};

export const validatePincode = (pincode) => {
  const re = /^[1-9][0-9]{5}$/;
  if (!pincode) return 'Pincode is required';
  if (!re.test(pincode)) return 'Please enter a valid 6-digit pincode';
  return '';
};

export const validateAddress = (address) => {
  if (!address) return 'Address is required';
  if (address.trim().length < 10) return 'Please enter a complete address';
  return '';
};

export const validateRequired = (value, fieldName = 'This field') => {
  if (!value || (typeof value === 'string' && !value.trim())) {
    return `${fieldName} is required`;
  }
  return '';
};
