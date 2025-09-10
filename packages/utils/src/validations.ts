/**
 * Validate email format
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate form data
 */
export function validateForm(data: Record<string, any>): {
  isValid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};
  
  // Add validation rules as needed
  if (data.email && !validateEmail(data.email)) {
    errors.email = 'Email inválido';
  }
  
  if (data.name && data.name.length < 2) {
    errors.name = 'Nome deve ter pelo menos 2 caracteres';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}